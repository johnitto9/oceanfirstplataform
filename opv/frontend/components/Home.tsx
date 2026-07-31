// components/Home.tsx
import React, { useState } from 'react';
import { FileUpload } from './FileUpload';
import { SpinnerIcon } from './icons/SpinnerIcon';
import { ResultDisplay } from './ResultDisplay';
import { validatePayments } from '../services/geminiService';
import { saveSession } from '../services/apiService';
import { ValidationReport } from '../types';

export const Home: React.FC = () => {
    const [vouchers, setVouchers] = useState<File[]>([]);
    const [bankStatements, setBankStatements] = useState<File[]>([]);
    const [debtReport, setDebtReport] = useState<File[]>([]);
    
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<ValidationReport | null>(null);

    const handleReset = () => {
        setVouchers([]);
        setBankStatements([]);
        setDebtReport([]);
        setIsLoading(false);
        setError(null);
        setResult(null);
    }

    const handleValidate = async () => {
        if (vouchers.length === 0 || bankStatements.length === 0 || debtReport.length === 0) {
            setError("Por favor, suba todos los archivos requeridos.");
            return;
        }

        setError(null);
        setIsLoading(true);
        setResult(null);

        try {
            const jsonString = await validatePayments(vouchers, bankStatements, debtReport[0]);
            
            // Clean the response from markdown code block
            const cleanedJsonString = jsonString.replace(/```json\n|```/g, '').trim();
            const reportData = JSON.parse(cleanedJsonString);

            // Save to backend
            const { sessionCode } = await saveSession(reportData, {
                vouchers,
                bankStatements,
                debtReport: debtReport[0],
            });

            // Augment report with session info
            const augmentedReport: ValidationReport = {
                ...reportData,
                detalle_operaciones: reportData.detalle_operaciones.map((op: any, index: number) => ({
                    ...op,
                    id_opv: `${sessionCode}-OP${(index + 1).toString().padStart(4, '0')}`,
                    session_id: sessionCode,
                }))
            };

            setResult(augmentedReport);

        } catch (e) {
            console.error(e);
            let errorMessage = "Ocurrió un error inesperado durante la validación.";
            if (e instanceof Error) {
                errorMessage = e.message;
            }
            setError(`Error en la validación: ${errorMessage}. Por favor, revise la consola para más detalles.`);
        } finally {
            setIsLoading(false);
        }
    };

    if (result) {
        return (
            <main className="container mx-auto px-4 py-8 md:py-12">
                <ResultDisplay report={result} onReset={handleReset} />
            </main>
        );
    }

    return (
        <main className="container mx-auto px-4 py-8 md:py-12">
            <header className="text-center mb-10">
                <h1 className="text-4xl font-extrabold text-ocean-deep dark:text-ocean-light">
                    Delify Payment Validator
                </h1>
                <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">
                    Sube los archivos para conciliar y validar pagos.
                </p>
            </header>
            
            <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800/50 p-8 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <FileUpload
                        id="vouchers"
                        label="1. Comprobantes"
                        description="IMG / PDF"
                        acceptedFileTypes="image/*,application/pdf"
                        multiple
                        onFilesChange={setVouchers}
                        files={vouchers}
                    />
                    <FileUpload
                        id="bank-statements"
                        label="2. Extractos"
                        description="PDF / IMG"
                        acceptedFileTypes="application/pdf,image/*"
                        multiple
                        onFilesChange={setBankStatements}
                        files={bankStatements}
                    />
                    <FileUpload
                        id="debt-report"
                        label="3. Deuda"
                        description="CSV / TXT / XLSX"
                        acceptedFileTypes=".csv,text/plain,.xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel"
                        onFilesChange={setDebtReport}
                        files={debtReport}
                    />
                </div>
                
                <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-600">
                    {error && <p className="text-center text-red-500 mb-4">{error}</p>}
                    <button
                        onClick={handleValidate}
                        disabled={isLoading || vouchers.length === 0 || bankStatements.length === 0 || debtReport.length === 0}
                        className="w-full bg-ocean-blue hover:bg-ocean-deep text-white font-bold py-3 px-4 rounded-lg transition-colors flex items-center justify-center shadow-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                        {isLoading ? (
                            <>
                                <SpinnerIcon className="animate-spin h-5 w-5 mr-3" />
                                Validando...
                            </>
                        ) : 'Iniciar Validación'}
                    </button>
                </div>
            </div>
        </main>
    );
};