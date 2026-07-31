// components/StatementViewer.tsx
import React from 'react';
import { OperationDetail } from '../types';
import { SpinnerIcon } from './icons/SpinnerIcon';
import { FileIcon } from './icons/FileIcon';

interface StatementViewerProps {
    fileUrl: string | null;
    isLoading: boolean;
    message: string;
    operation: OperationDetail | null;
}

export const StatementViewer: React.FC<StatementViewerProps> = ({ fileUrl, isLoading, message, operation }) => {

    const renderContent = () => {
        if (isLoading) {
            return (
                <div className="flex flex-col items-center justify-center h-full">
                    <SpinnerIcon className="animate-spin h-12 w-12 text-ocean-blue" />
                    <p className="mt-4 text-gray-500 dark:text-gray-400">Cargando extracto...</p>
                </div>
            );
        }

        if (fileUrl) {
            return (
                <iframe
                    src={fileUrl}
                    className="w-full h-full border-0"
                    title="Bank Statement"
                />
            );
        }

        return (
            <div className="flex flex-col items-center justify-center h-full text-center">
                <FileIcon className="h-16 w-16 text-gray-300 dark:text-gray-600 mb-4" />
                <p className="text-gray-500 dark:text-gray-400">{message}</p>
            </div>
        );
    };

    return (
        <div className="bg-white dark:bg-gray-800/50 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 h-[80vh] flex flex-col">
            <header className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
                 <h3 className="text-lg font-semibold text-ocean-deep dark:text-ocean-light truncate">
                    Visor de Extracto
                 </h3>
                 <p className="text-xs text-gray-500 dark:text-gray-400 truncate" title={operation?.match_bancario?.archivo_extracto || ''}>
                    {operation?.match_bancario?.archivo_extracto || 'Ningún archivo seleccionado'}
                 </p>
            </header>
            <div className="flex-grow p-2">
                {renderContent()}
            </div>
        </div>
    );
};