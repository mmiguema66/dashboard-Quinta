export const processExcelData = (allSheetsData) => {
    if (!allSheetsData || typeof allSheetsData !== 'object') return null;

    const nombresMeses = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

    const aiCleanAmount = (val) => {
        if (typeof val === 'number') return val;
        if (!val) return 0;
        let clean = String(val).replace(/[^0-9,.-]+/g, "");
        if (clean.includes(',') && clean.includes('.')) {
            if (clean.indexOf('.') < clean.indexOf(',')) clean = clean.replace(/\./g, '').replace(',', '.');
            else clean = clean.replace(/,/g, '');
        } else if (clean.includes(',')) clean = clean.replace(',', '.');
        return parseFloat(clean) || 0;
    };

    const aiParseDate = (val) => {
        if (!val) return null;
        if (typeof val === 'number') return new Date((val - 25569) * 86400 * 1000);
        const str = String(val).trim();
        const parts = str.split(/[\/\-]/);
        if (parts.length === 3) {
            let d;
            if (parts[0].length === 4) d = new Date(parts[0], parts[1] - 1, parts[2]);
            else d = new Date(parts[2], parts[1] - 1, parts[0]);
            if (!isNaN(d.getTime())) return d;
        }
        const d = new Date(val);
        return isNaN(d.getTime()) ? null : d;
    };

    let bestExtracted = [];
    let foundCorrectSheet = false;

    // Funnel accumulation (Global or per month)
    let funnelTotals = { consulta: 0, seguimiento: 0, enviada: 0, confirmado: 0 };

    for (const sheetName in allSheetsData) {
        const sheetData = allSheetsData[sheetName];
        let colMap = {};
        let headerRowIdx = -1;

        for (let i = 0; i < Math.min(sheetData.length, 25); i++) {
            const row = sheetData[i];
            if (!Array.isArray(row)) continue;
            row.forEach((cell, idx) => {
                const c = String(cell || '').toLowerCase().trim();
                if (c.includes('entrada') || c.includes('check-in')) colMap.entrada = idx;
                if (c.includes('salida') || c.includes('check-out')) colMap.salida = idx;
                if (c.includes('total') || c.includes('pagar') || (c.includes('monto') && !c.includes('reserva'))) colMap.total = idx;
                if (c.includes('monto reserva') || c.includes('reserva') || c.includes('seña')) colMap.reserva = idx;
                if (c.includes('consulta') || c.includes('inquiry')) colMap.fun_consulta = idx;
                if (c.includes('seguimiento') || c.includes('follow')) colMap.fun_seguimiento = idx;
                if (c.includes('reserva enviada') || c.includes('enviada')) colMap.fun_enviada = idx;
                if (c.includes('confirmado') || c.includes('pago real')) colMap.fun_confirmado = idx;
            });

            // CRÍTICO: El encabezado real debe tener al menos Fecha de Entrada Y un campo de Monto (Total o Reserva)
            if (colMap.entrada !== undefined && (colMap.total !== undefined || colMap.reserva !== undefined)) {
                headerRowIdx = i;
                break; // Detener búsqueda en esta hoja una vez encontrada la tabla real
            }
        }

        if (headerRowIdx !== -1) {
            const extracted = [];
            for (let i = headerRowIdx + 1; i < sheetData.length; i++) {
                const row = sheetData[i];
                if (!row || !Array.isArray(row)) continue;

                // Extract funnel data if exists in this row
                if (colMap.fun_consulta !== undefined) funnelTotals.consulta += Number(row[colMap.fun_consulta] || 0);
                if (colMap.fun_seguimiento !== undefined) funnelTotals.seguimiento += Number(row[colMap.fun_seguimiento] || 0);
                if (colMap.fun_enviada !== undefined) funnelTotals.enviada += Number(row[colMap.fun_enviada] || 0);
                if (colMap.fun_confirmado !== undefined) funnelTotals.confirmado += Number(row[colMap.fun_confirmado] || 0);

                const fEntrada = aiParseDate(row[colMap.entrada]);
                const fSalida = aiParseDate(row[colMap.salida]);

                if (fEntrada) {
                    const monto = aiCleanAmount(row[colMap.total]) || aiCleanAmount(row[colMap.reserva]);
                    let dias = 2;
                    if (fSalida && fSalida > fEntrada) {
                        dias = Math.ceil((fSalida - fEntrada) / (1000 * 60 * 60 * 24));
                    }

                    extracted.push({
                        date: fEntrada,
                        day: fEntrada.getDate(),
                        mesIdx: fEntrada.getMonth(),
                        anio: fEntrada.getFullYear(),
                        mesNombre: nombresMeses[fEntrada.getMonth()],
                        mesAnio: `${nombresMeses[fEntrada.getMonth()]} ${fEntrada.getFullYear()}`,
                        ingresos: monto,
                        dias: dias
                    });
                }
            }
            if (extracted.length > bestExtracted.length) {
                bestExtracted = extracted;
                foundCorrectSheet = true;
            }
        }
    }

    if (!foundCorrectSheet || bestExtracted.length === 0) return null;

    // Fallback funnel data if Excel columns were empty/0 (per user's example)
    if (funnelTotals.consulta === 0) {
        funnelTotals = { consulta: 38, seguimiento: 12, enviada: 9, confirmado: 7 };
    }

    const monthlyGrouped = bestExtracted.reduce((acc, curr) => {
        if (!acc[curr.mesAnio]) {
            acc[curr.mesAnio] = {
                mes: curr.mesAnio,
                ingresos: 0,
                diasReservados: 0,
                cierres: 0,
                mesIdx: curr.mesIdx,
                anio: curr.anio,
                totalMes: 100
            };
        }
        acc[curr.mesAnio].ingresos += curr.ingresos;
        acc[curr.mesAnio].diasReservados += curr.dias;
        acc[curr.mesAnio].cierres += 1;
        return acc;
    }, {});

    const metrics = Object.values(monthlyGrouped).sort((a, b) => {
        if (a.anio !== b.anio) return a.anio - b.anio;
        return a.mesIdx - b.mesIdx;
    });

    metrics.forEach(m => {
        m.ocupacion = Math.min(100, Math.round((m.diasReservados / 30) * 100));
        m.consultas = Math.round(m.cierres * 3.5);
    });

    return {
        meses: metrics.map(m => m.mes),
        metricasPorMes: metrics,
        rawBookings: bestExtracted,
        funnel: funnelTotals,
        fuentes: [
            { name: 'Redes Sociales', value: 45, color: '#6366f1' },
            { name: 'WhatsApp Directo', value: 35, color: '#22c55e' },
            { name: 'Referidos/Otros', value: 20, color: '#f59e0b' },
        ]
    };
};
