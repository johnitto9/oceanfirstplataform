// components/Search.tsx
import React, { useState, useEffect, useCallback } from 'react';
import { OperationDetail } from '../types';
import { getAllSessions, searchOperations as apiSearchOperations, getFileUrl } from '../services/apiService';
import { SpinnerIcon } from './icons/SpinnerIcon';
import { OperationResultTable } from './OperationResultTable';
import { StatementViewer } from './StatementViewer';

export const Search: React.FC = () => {
    const [query, setQuery] = useState('');
    const [searchResults, setSearchResults] = useState<OperationDetail[]>([]);
    const [recentSessions, setRecentSessions] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [selectedOperation, setSelectedOperation] = useState<OperationDetail | null>(null);
    const [statementFileUrl, setStatementFileUrl] = useState<string | null>(null);
    const [isViewerLoading, setIsViewerLoading] = useState(false);
    const [viewerMessage, setViewerMessage] = useState<string>("Seleccione una operación para ver el extracto.");

    const fetchRecentSessions = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const sessions = await getAllSessions();
            setRecentSessions(sessions);
        } catch (err) {
            setError("Error al cargar las sesiones recientes.");
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchRecentSessions();
    }, [fetchRecentSessions]);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        setSelectedOperation(null);
        setStatementFileUrl(null);
        setViewerMessage("Seleccione una operación para ver el extracto.");

        if (!query.trim()) {
            setSearchResults([]);
            return;
        }
        setIsLoading(true);
        setError(null);
        try {
            const results = await apiSearchOperations(query);
            setSearchResults(results);
             if (results.length === 0) {
                setViewerMessage("No se encontraron resultados para su búsqueda.");
            }
        } catch (err) {
            setError("Error durante la búsqueda.");
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleSelectOperation = async (op: OperationDetail) => {
        setSelectedOperation(op);
        setIsViewerLoading(true);
        setStatementFileUrl(null);
        setViewerMessage('');

        const fileId = op.match_bancario?.file_id;
        if (!fileId) {
            setViewerMessage("Esta operación no tiene un extracto bancario asociado.");
            setIsViewerLoading(false);
            return;
        }

        try {
            setStatementFileUrl(getFileUrl(fileId));
        } catch (error) {
            console.error(error);
            setViewerMessage("No se pudo cargar el archivo del extracto.");
        } finally {
            setIsViewerLoading(false);
        }
    };


    return (
        <main className="container mx-auto px-4 py-8 md:py-12">
            <header className="text-center mb-10">
                <h1 className="text-4xl font-extrabold text-ocean-deep dark:text-ocean-light">
                    Buscador
                </h1>
                <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">
                    Busca por ID, sesión, cliente, archivo o monto.
                </p>
            </header>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-8">
                    {/* --- Search Form --- */}
                    <form onSubmit={handleSearch} className="flex gap-2">
                        <input
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Buscar..."
                            className="flex-grow w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-ocean-blue bg-white dark:bg-gray-700"
                        />
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="bg-ocean-blue hover:bg-ocean-deep text-white font-bold py-2 px-4 rounded-lg transition-colors flex items-center justify-center disabled:bg-gray-400"
                        >
                            {isLoading ? <SpinnerIcon className="animate-spin h-5 w-5" /> : 'Buscar'}
                        </button>
                    </form>

                    {error && <p className="text-center text-red-500">{error}</p>}
                    
                    {/* --- Search Results --- */}
                    {query.trim() && (
                        <div>
                            <h2 className="text-2xl font-semibold mb-4 text-ocean-deep dark:text-ocean-light">Resultados</h2>
                            {isLoading ? <SpinnerIcon className="animate-spin h-8 w-8 mx-auto text-ocean-blue" /> : 
                                <OperationResultTable 
                                    operations={searchResults} 
                                    onRowClick={handleSelectOperation} 
                                    selectedOpId={selectedOperation?.id_opv}
                                />
                            }
                        </div>
                    )}
                    
                    {/* --- Recent Sessions --- */}
                    <div className="space-y-6">
                        <h2 className="text-2xl font-semibold text-ocean-deep dark:text-ocean-light">Sesiones Recientes</h2>
                        {isLoading && recentSessions.length === 0 ? <SpinnerIcon className="animate-spin h-8 w-8 mx-auto text-ocean-blue" /> : null}
                        {!isLoading && recentSessions.length === 0 ? <p className="text-center text-gray-500 dark:text-gray-400 py-8">No hay sesiones guardadas.</p> : null}
                        {recentSessions.map(session => (
                            <details key={session.sessionId} className="bg-white dark:bg-gray-800/50 p-4 rounded-lg shadow border border-gray-200 dark:border-gray-700 overflow-hidden">
                                <summary className="cursor-pointer font-semibold text-ocean-deep dark:text-ocean-light flex justify-between items-center">
                                    <span>Sesión {session.sessionId}</span>
                                    <span className="text-sm font-normal text-gray-500 dark:text-gray-400">{new Date(session.createdAt).toLocaleString('es-AR')}</span>
                                </summary>
                                <div className="mt-4">
                                    <OperationResultTable 
                                        operations={session.report.detalle_operaciones}
                                        onRowClick={handleSelectOperation}
                                        selectedOpId={selectedOperation?.id_opv}
                                    />
                                </div>
                            </details>
                        ))}
                    </div>
                </div>

                <div className="lg:col-span-2">
                   <div className="sticky top-24">
                     <StatementViewer 
                        fileUrl={statementFileUrl}
                        isLoading={isViewerLoading}
                        message={viewerMessage}
                        operation={selectedOperation}
                     />
                   </div>
                </div>
            </div>
        </main>
    );
};