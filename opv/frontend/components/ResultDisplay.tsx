// components/ResultDisplay.tsx
import React, { useMemo, useRef } from 'react';
import { ValidationReport, OperationDetail, GroupedOperations } from '../types';
import { TruncatedCell } from './TruncatedCell';

// Make TypeScript aware of the libraries loaded from the CDN
declare var html2canvas: any;
// This is to inform TS that jspdf will be on the window object
declare global {
    interface Window {
        jspdf: any;
    }
}


interface ResultDisplayProps {
  report: ValidationReport;
  onReset: () => void;
}

const getStatusColor = (status: string) => {
  switch (status.toUpperCase()) {
    case 'APROBADO':
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
    case 'PENDIENTE':
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
    case 'RECHAZADO':
    case 'REVISIÓN MANUAL':
      return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
  }
};

const StatCard: React.FC<{ title: string; value: string | number; }> = ({ title, value }) => (
    <div className="bg-white dark:bg-gray-800/50 p-4 rounded-lg shadow border border-gray-200 dark:border-gray-700">
        <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">{title}</h3>
        <p className="mt-1 text-2xl font-semibold text-ocean-deep dark:text-ocean-light">{value}</p>
    </div>
);

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ report, onReset }) => {
  const reportRef = useRef<HTMLDivElement>(null);

  const formatCurrency = (amount: number | null) => {
    if (amount === null || amount === undefined) return 'N/A';
    return amount.toLocaleString('es-AR', { style: 'currency', currency: 'ARS' });
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).catch(err => console.error('Failed to copy: ', err));
  };
  
  const handleDownloadPdf = () => {
    const input = reportRef.current;
    if (!input || !window.jspdf) {
        console.error("jsPDF library not found.");
        return;
    }

    const { jsPDF } = window.jspdf;

    const downloadButton = input.querySelector('#download-button');
    const resetButton = input.querySelector('#reset-button');
    if(downloadButton) (downloadButton as HTMLElement).style.display = 'none';
    if(resetButton) (resetButton as HTMLElement).style.display = 'none';

    html2canvas(input, { scale: 2 }).then(canvas => {
      if(downloadButton) (downloadButton as HTMLElement).style.display = 'inline-flex';
      if(resetButton) (resetButton as HTMLElement).style.display = 'inline-flex';

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const ratio = canvasWidth / canvasHeight;
      let pdfHeight = pdfWidth / ratio;
      
      let position = 0;
      let heightLeft = pdfHeight;
      const pageHeight = pdf.internal.pageSize.getHeight();

      pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = position - pageHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight);
        heightLeft -= pageHeight;
      }

      const sessionId = report.detalle_operaciones[0]?.session_id || Date.now();
      pdf.save(`reporte-opv-${sessionId}.pdf`);
    });
  };

  const groupedOperations = useMemo(() => {
    const groups: GroupedOperations = {};
    if (!report.detalle_operaciones) return groups;

    for (const op of report.detalle_operaciones) {
      const clientName = op.cliente_identificado || 'Cliente No Identificado';
      // If client is not identified (e.g., 'ILEGIBLE'), create a unique group key 
      // for each such operation to treat it as an individual entry.
      const groupKey = (clientName === 'Cliente No Identificado' || clientName.toUpperCase() === 'ILEGIBLE')
        ? `unidentified-${op.id_opv}`
        : clientName;

      if (!groups[groupKey]) {
        groups[groupKey] = { 
            operations: [], 
            summary: { deuda_anterior: null, total_pagado: 0, nuevo_saldo: null },
            cuenta: op.cuenta_cliente || null
        };
      }
      // If we didn't have the account before but find it now, update it (first non-null wins)
      if (!groups[groupKey].cuenta && op.cuenta_cliente) {
        groups[groupKey].cuenta = op.cuenta_cliente;
      }

      groups[groupKey].operations.push(op);
    }

    for (const groupKey in groups) {
      const clientOps = groups[groupKey].operations;
      const total_pagado = clientOps.reduce((sum, op) => (op.estado.toUpperCase() === 'APROBADO' ? sum + op.monto : sum), 0);
      const firstOpWithDebt = clientOps.find(op => op.conciliacion_deuda?.deuda_anterior != null);
      const deuda_anterior = firstOpWithDebt?.conciliacion_deuda?.deuda_anterior ?? null;
      const nuevo_saldo = deuda_anterior !== null ? deuda_anterior - total_pagado : null;

      groups[groupKey].summary = { deuda_anterior, total_pagado, nuevo_saldo };
    }

    return groups;
  }, [report]);

  return (
    <div className="space-y-8" ref={reportRef}>
        <div className="flex justify-between items-start">
            <div>
              <h2 className="text-3xl font-bold text-ocean-deep dark:text-ocean-light">Resultados de Validación</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Sesión: {report.detalle_operaciones[0]?.session_id}</p>
            </div>
            <div className="flex space-x-2">
                 <button
                    id="download-button"
                    onClick={handleDownloadPdf}
                    className="bg-ocean-blue hover:bg-ocean-deep text-white font-bold py-2 px-4 rounded-lg transition-colors inline-flex items-center"
                >
                    Descargar PDF
                </button>
                 <button
                    id="reset-button"
                    onClick={onReset}
                    className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 font-bold py-2 px-4 rounded-lg transition-colors"
                >
                    Nueva Sesión
                </button>
            </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard title="Comprobantes" value={report.resumen_ejecutivo.total_comprobantes} />
            <StatCard title="Aprobado" value={formatCurrency(report.resumen_ejecutivo.aprobados_monto_total)} />
            <StatCard title="Pendiente" value={formatCurrency(report.resumen_ejecutivo.pendientes_monto_total)} />
            <StatCard title="Rechazadas" value={report.resumen_ejecutivo.rechazados_cantidad} />
        </div>

        <div>
            <h3 className="text-xl font-semibold mb-4 text-ocean-deep dark:text-ocean-light">Detalle de Operaciones</h3>
            <div className="overflow-x-auto bg-white dark:bg-gray-800/50 rounded-lg shadow border border-gray-200 dark:border-gray-700">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">ID OPV</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Cliente</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Comprobante</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Estado</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Monto</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Notas</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {Object.entries(groupedOperations).map(([groupKey, data]) => {
                            const clientName = data.operations[0]?.cliente_identificado || 'Cliente No Identificado';
                            const isClientIdentified = clientName.toUpperCase() !== 'ILEGIBLE' && clientName !== 'Cliente No Identificado';
                            const clientAccount = data.cuenta ? `(Cta: ${data.cuenta})` : '';

                            return (
                                <React.Fragment key={groupKey}>
                                    <tr className="bg-gray-100 dark:bg-gray-700/50">
                                        <td colSpan={6} className="px-6 py-3 text-sm font-bold text-ocean-deep dark:text-ocean-light">
                                            Cliente: {clientName} <span className="text-gray-500 dark:text-gray-400 font-normal ml-2">{clientAccount}</span>
                                        </td>
                                    </tr>
                                    {data.operations.map((op: OperationDetail) => (
                                        <tr key={op.id_opv} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-500 dark:text-gray-400">
                                                <span title="Copiar ID" className="cursor-pointer" onClick={() => copyToClipboard(op.id_opv)}>
                                                    {op.id_opv}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-200">
                                                {op.cliente_identificado}
                                                {op.cuenta_cliente && <span className="block text-xs text-gray-500">Cta: {op.cuenta_cliente}</span>}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-200">
                                               <TruncatedCell text={op.archivo_comprobante} />
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(op.estado)}`}>
                                                    {op.estado}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-200 font-mono">{formatCurrency(op.monto)}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 truncate" title={op.motivo_rechazo || op.notas || ''}>{op.motivo_rechazo || op.notas}</td>
                                        </tr>
                                    ))}
                                    {isClientIdentified ? (
                                        <tr className="bg-gray-100 dark:bg-gray-900/50 font-medium">
                                            <td colSpan={3} className="px-6 py-3 text-right text-sm text-gray-700 dark:text-gray-300">
                                                Resumen para {clientName}:
                                            </td>
                                            <td className="px-6 py-3 text-sm text-gray-700 dark:text-gray-300">
                                                Deuda Anterior: {formatCurrency(data.summary.deuda_anterior)}
                                            </td>
                                            <td colSpan={2} className={`px-6 py-3 text-lg font-bold ${data.summary.nuevo_saldo !== null && data.summary.nuevo_saldo <= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                                                Saldo Final: {formatCurrency(data.summary.nuevo_saldo)}
                                            </td>
                                        </tr>
                                    ) : (
                                        <tr className="bg-gray-100 dark:bg-gray-900/50 font-medium">
                                            <td colSpan={6} className="px-6 py-3 text-center text-sm text-gray-500 dark:text-gray-400 italic">
                                                Conciliación no aplicable para cliente no identificado.
                                            </td>
                                        </tr>
                                    )}
                                </React.Fragment>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
  );
};