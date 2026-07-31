// components/OperationResultTable.tsx
import React from 'react';
import { OperationDetail } from '../types';
import { TruncatedCell } from './TruncatedCell';

interface OperationResultTableProps {
    operations: OperationDetail[];
    onRowClick: (operation: OperationDetail) => void;
    selectedOpId?: string | null;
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

const formatCurrency = (amount: number | null) => {
    if (amount === null || amount === undefined) return 'N/A';
    return amount.toLocaleString('es-AR', { style: 'currency', currency: 'ARS' });
};

export const OperationResultTable: React.FC<OperationResultTableProps> = ({ operations, onRowClick, selectedOpId }) => {
    if (operations.length === 0) {
        return <p className="text-center text-gray-500 dark:text-gray-400 py-8">No se encontraron operaciones.</p>;
    }
    return (
        <div className="overflow-x-auto bg-white dark:bg-gray-800/50 rounded-lg shadow border border-gray-200 dark:border-gray-700 max-h-[60vh] overflow-y-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-700 sticky top-0">
                    <tr>
                        <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">ID OPV</th>
                        <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Cliente</th>
                        <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Comprobante</th>
                        <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Estado</th>
                        <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Monto</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {operations.map(op => (
                        <tr 
                            key={op.id_opv} 
                            onClick={() => onRowClick(op)}
                            className={`cursor-pointer transition-colors duration-150 ${op.id_opv === selectedOpId ? 'bg-ocean-light/30 dark:bg-ocean-deep/50' : 'hover:bg-gray-50 dark:hover:bg-gray-800'}`}
                        >
                            <td className="px-4 py-4 whitespace-nowrap text-sm font-mono text-gray-500 dark:text-gray-400">{op.id_opv}</td>
                            <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-200">
                                {op.cliente_identificado}
                                {op.cuenta_cliente && <span className="block text-xs text-gray-500">Cta: {op.cuenta_cliente}</span>}
                            </td>
                            <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-200">
                                <TruncatedCell text={op.archivo_comprobante} maxLength={15} />
                            </td>
                            <td className="px-4 py-4 whitespace-nowrap text-sm">
                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(op.estado)}`}>
                                    {op.estado}
                                </span>
                            </td>
                            <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-200 font-mono">{formatCurrency(op.monto)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}