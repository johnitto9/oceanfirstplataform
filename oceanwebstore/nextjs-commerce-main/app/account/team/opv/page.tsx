'use client';

import React, { useState, useMemo, useRef, useCallback, useEffect } from 'react';
import { validatePayments } from 'lib/opv/gemini-service';
import { opvApi } from 'lib/opv/api';
import { useOPVAuth } from 'lib/opv/auth-context';
import {
  ValidationReport,
  OperationDetail,
  GroupedOperations,
  VoucherWithMetadata
} from 'lib/opv/types';

// Declare global types for CDN libraries
declare global {
  interface Window {
    jspdf: any;
  }
}

// ===============================================
// ICON COMPONENTS
// ===============================================

const SpinnerIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
);

const UploadIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" x2="12" y1="3" y2="15" />
  </svg>
);

const FileIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
  </svg>
);

const SearchIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
  </svg>
);

const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const EditIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const TrashIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M3 6h18" />
    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    <line x1="10" x2="10" y1="11" y2="17" />
    <line x1="14" x2="14" y1="11" y2="17" />
  </svg>
);

// ===============================================
// HEADER COMPONENT
// ===============================================

interface OPVHeaderProps {
  currentView: 'validate' | 'search';
  onViewChange: (view: 'validate' | 'search') => void;
}

const OPVHeader: React.FC<OPVHeaderProps> = ({ currentView, onViewChange }) => {
  const { logout, user } = useOPVAuth();

  return (
    <header className="mb-8 border-b border-gray-200 dark:border-gray-700">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-[#ec0a8e] dark:text-[#ec0a8e]" style={{ fontFamily: "'Inter', 'Segoe UI', -apple-system, sans-serif" }}>
            Validador de Pagos Delify
          </h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Sistema de validación y conciliación de pagos
          </p>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden text-sm text-gray-600 dark:text-gray-400 sm:block" suppressHydrationWarning>{user?.email}</span>
          <button
            onClick={logout}
            className="rounded-lg px-4 py-2 text-sm font-medium text-neutral-700 transition hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-700"
          >
            Cerrar Sesión
          </button>
        </div>
      </div>

      <nav className="flex space-x-1">
        <button
          onClick={() => onViewChange('validate')}
          className={`relative px-6 py-3 font-semibold transition-all cursor-pointer ${
            currentView === 'validate'
              ? 'text-[#ec0a8e] dark:text-[#ec0a8e]'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
          }`}
        >
          <span className="flex items-center gap-2">
            <CheckIcon className="w-5 h-5" />
            Validar
          </span>
          {currentView === 'validate' && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#ec0a8e]"></span>
          )}
        </button>
        <button
          onClick={() => onViewChange('search')}
          className={`relative px-6 py-3 font-semibold transition-all cursor-pointer ${
            currentView === 'search'
              ? 'text-[#ec0a8e] dark:text-[#ec0a8e]'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
          }`}
        >
          <span className="flex items-center gap-2">
            <SearchIcon className="w-5 h-5" />
            Buscar
          </span>
          {currentView === 'search' && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#ec0a8e]"></span>
          )}
        </button>
      </nav>
    </header>
  );
};

// ===============================================
// TRUNCATED CELL COMPONENT
// ===============================================

interface TruncatedCellProps {
  text: string;
  maxLength?: number;
}

const TruncatedCell: React.FC<TruncatedCellProps> = ({ text, maxLength = 20 }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!text || text.length <= maxLength) {
    return <span>{text}</span>;
  }

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsExpanded(!isExpanded);
  };

  return (
    <span
      className="cursor-pointer hover:text-[#ec0a8e]"
      onClick={handleClick}
      title={isExpanded ? "Click para contraer" : "Click para expandir"}
    >
      {isExpanded ? text : `${text.substring(0, maxLength)}...`}
    </span>
  );
};

// ===============================================
// FILE UPLOAD COMPONENT
// ===============================================

interface FileUploadProps {
  id: string;
  label: string;
  description: string;
  acceptedFileTypes: string;
  multiple?: boolean;
  onFilesChange: (files: File[]) => void;
  files: File[];
}

interface VoucherFileUploadProps {
  id: string;
  label: string;
  description: string;
  acceptedFileTypes: string;
  onVouchersChange: (vouchers: VoucherWithMetadata[]) => void;
  vouchers: VoucherWithMetadata[];
}

const FileUpload: React.FC<FileUploadProps> = ({
  id,
  label,
  description,
  acceptedFileTypes,
  multiple = false,
  onFilesChange,
  files,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback((fileList: FileList | null) => {
    if (fileList) {
      const newFiles = Array.from(fileList);

      if (!multiple) {
        onFilesChange(newFiles);
      } else {
        // Append logic: Filter out duplicates based on name and size
        const uniqueNewFiles = newFiles.filter(nf =>
            !files.some(cf => cf.name === nf.name && cf.size === nf.size)
        );
        onFilesChange([...files, ...uniqueNewFiles]);
      }
    }
  }, [onFilesChange, files, multiple]);

  const handleDragEnter = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleClear = () => {
    onFilesChange([]);
    if(inputRef.current) {
        inputRef.current.value = "";
    }
  }

  const handleRemoveFile = (indexToRemove: number) => {
      const updatedFiles = files.filter((_, index) => index !== indexToRemove);
      onFilesChange(updatedFiles);
  }

  return (
    <div className="w-full">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{label}</label>
      <label
        htmlFor={id}
        className={`relative flex flex-col items-center justify-center w-full h-40 border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-200
          ${isDragging ? 'border-[#ec0a8e] bg-[#ec0a8e]/20' : 'border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
          <UploadIcon className="w-10 h-10 mb-3 text-gray-400" />
          <p className="mb-2 text-sm text-gray-500 dark:text-gray-400"><span className="font-semibold">Click o arrastra</span> para subir</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">{description}</p>
        </div>
        <input
          id={id}
          ref={inputRef}
          type="file"
          className="hidden"
          accept={acceptedFileTypes}
          multiple={multiple}
          onChange={(e) => handleFiles(e.target.files)}
        />
      </label>
      {files.length > 0 && (
        <div className="mt-4">
          <div className="flex justify-between items-center mb-1">
            <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300">Seleccionados: {files.length}</h4>
             <button onClick={handleClear} className="text-xs text-red-500 hover:text-red-700 font-medium">Limpiar Todo</button>
          </div>
          <ul className="max-h-32 overflow-y-auto space-y-2 pr-2">
            {files.map((file, index) => (
              <li key={index} className="flex items-center text-sm text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 p-2 rounded-md group">
                <FileIcon className="w-5 h-5 mr-2 text-gray-400 flex-shrink-0" />
                <span className="truncate flex-grow" title={file.name}>{file.name}</span>
                <span className="text-xs text-gray-400 dark:text-gray-500 pl-2 mr-2">{Math.round(file.size / 1024)} KB</span>
                <button
                    onClick={(e) => { e.preventDefault(); handleRemoveFile(index); }}
                    className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Eliminar archivo"
                >
                    &times;
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

const VoucherFileUpload: React.FC<VoucherFileUploadProps> = ({
  id,
  label,
  description,
  acceptedFileTypes,
  onVouchersChange,
  vouchers,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editValue, setEditValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback((fileList: FileList | null) => {
    if (fileList) {
      const newFiles = Array.from(fileList);
      const uniqueNewFiles = newFiles.filter(nf =>
        !vouchers.some(v => v.file.name === nf.name && v.file.size === nf.size)
      );
      const newVouchers: VoucherWithMetadata[] = uniqueNewFiles.map(file => ({ file }));
      onVouchersChange([...vouchers, ...newVouchers]);
    }
  }, [onVouchersChange, vouchers]);

  const handleDragEnter = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleClear = () => {
    onVouchersChange([]);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const handleRemoveVoucher = (indexToRemove: number) => {
    const updated = vouchers.filter((_, index) => index !== indexToRemove);
    onVouchersChange(updated);
    if (editingIndex === indexToRemove) {
      setEditingIndex(null);
    }
  };

  const handleEditClick = (index: number) => {
    setEditingIndex(index);
    setEditValue(vouchers[index].clientName || '');
  };

  const handleSaveMetadata = (index: number) => {
    const updated = [...vouchers];
    updated[index] = { file: updated[index].file, clientName: editValue.trim() || undefined };
    onVouchersChange(updated);
    setEditingIndex(null);
    setEditValue('');
  };

  const handleCancelEdit = () => {
    setEditingIndex(null);
    setEditValue('');
  };

  return (
    <div className="w-full">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{label}</label>
      <label
        htmlFor={id}
        className={`relative flex flex-col items-center justify-center w-full h-40 border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-200
          ${isDragging ? 'border-[#ec0a8e] bg-[#ec0a8e]/20' : 'border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
          <UploadIcon className="w-10 h-10 mb-3 text-gray-400" />
          <p className="mb-2 text-sm text-gray-500 dark:text-gray-400"><span className="font-semibold">Click o arrastra</span> para subir</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">{description}</p>
        </div>
        <input
          id={id}
          ref={inputRef}
          type="file"
          className="hidden"
          accept={acceptedFileTypes}
          multiple
          onChange={(e) => handleFiles(e.target.files)}
        />
      </label>
      {vouchers.length > 0 && (
        <div className="mt-4">
          <div className="flex justify-between items-center mb-1">
            <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300">Seleccionados: {vouchers.length}</h4>
            <button onClick={handleClear} className="text-xs text-red-500 hover:text-red-700 font-medium">Limpiar Todo</button>
          </div>
          <ul className="max-h-32 overflow-y-auto space-y-2 pr-2">
            {vouchers.map((voucher, index) => (
              <li key={index} className="bg-gray-100 dark:bg-gray-800 p-2 rounded-md group">
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                  <FileIcon className="w-5 h-5 mr-2 text-gray-400 flex-shrink-0" />
                  <span className="truncate flex-grow" title={voucher.file.name}>{voucher.file.name}</span>
                  <span className="text-xs text-gray-400 dark:text-gray-500 pl-2 mr-2">{Math.round(voucher.file.size / 1024)} KB</span>
                  <button
                    onClick={(e) => { e.preventDefault(); handleEditClick(index); }}
                    className="text-[#ec0a8e] hover:text-[#006699] p-1 transition-colors"
                    title="Agregar nombre del cliente"
                  >
                    <EditIcon className="w-4 h-4" />
                  </button>
                  <button
                    onClick={(e) => { e.preventDefault(); handleRemoveVoucher(index); }}
                    className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity ml-1"
                    title="Eliminar archivo"
                  >
                    &times;
                  </button>
                </div>
                {voucher.clientName && editingIndex !== index && (
                  <div className="mt-1 ml-7 text-xs text-[#ec0a8e] dark:text-[#ec0a8e]">
                    Cliente: {voucher.clientName}
                  </div>
                )}
                {editingIndex === index && (
                  <div className="mt-2 ml-7 flex gap-2">
                    <input
                      type="text"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      placeholder="Nombre del cliente"
                      className="flex-grow px-2 py-1 text-xs border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-[#ec0a8e]"
                      autoFocus
                    />
                    <button
                      onClick={() => handleSaveMetadata(index)}
                      className="px-2 py-1 text-xs bg-[#ec0a8e] text-white rounded hover:bg-[#006699] transition-colors"
                    >
                      OK
                    </button>
                    <button
                      onClick={handleCancelEdit}
                      className="px-2 py-1 text-xs bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-200 rounded hover:bg-gray-400 dark:hover:bg-gray-500 transition-colors"
                    >
                      ✕
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

// ===============================================
// RESULT DISPLAY COMPONENT
// ===============================================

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
        <p className="mt-1 text-2xl font-semibold text-[#006699] dark:text-[#ec0a8e]">{value}</p>
    </div>
);

interface ResultDisplayProps {
  report: ValidationReport;
  onReset: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ report, onReset }) => {
  const reportRef = useRef<HTMLDivElement>(null);

  const formatCurrency = (amount: number | null) => {
    if (amount === null || amount === undefined) return 'N/A';
    return amount.toLocaleString('es-AR', { style: 'currency', currency: 'ARS' });
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).catch(err => console.error('Failed to copy: ', err));
  };


  const handleDownloadPdf = async () => {
    console.info('[OPV][PDF] Download requested');
    
    if (!window.jspdf) {
        alert('Error: La librería jsPDF no está cargada. Por favor, recarga la página.');
        console.error('jsPDF not loaded');
        return;
    }

    try {
      const { jsPDF } = window.jspdf;
      const { default: autoTable } = await import('jspdf-autotable');
      
      const pdf = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
      const sessionId = report.detalle_operaciones[0]?.session_id || Date.now();
      
      // Título
      pdf.setFontSize(18);
      pdf.setTextColor(0, 102, 153); // #006699
      pdf.text('Resultados de Validación OPV', 14, 20);
      
      pdf.setFontSize(10);
      pdf.setTextColor(100, 100, 100);
      pdf.text(`Sesión: ${sessionId}`, 14, 28);
      
      // Resumen ejecutivo
      pdf.setFontSize(12);
      pdf.setTextColor(0, 0, 0);
      pdf.text('Resumen Ejecutivo', 14, 38);
      
      const summaryData = [
        ['Comprobantes', report.resumen_ejecutivo.total_comprobantes.toString()],
        ['Aprobado', formatCurrency(report.resumen_ejecutivo.aprobados_monto_total)],
        ['Pendiente', formatCurrency(report.resumen_ejecutivo.pendientes_monto_total)],
        ['Rechazadas', report.resumen_ejecutivo.rechazados_cantidad.toString()]
      ];
      
      autoTable(pdf, {
        startY: 42,
        head: [['Concepto', 'Valor']],
        body: summaryData,
        theme: 'grid',
        headStyles: { fillColor: [0, 102, 153], textColor: 255 },
        margin: { left: 14, right: 14 }
      });
      
      // Detalle de operaciones por cliente
      let currentY = (pdf as any).lastAutoTable.finalY + 10;
      
      pdf.setFontSize(12);
      pdf.text('Detalle de Operaciones', 14, currentY);
      currentY += 6;
      
      Object.entries(groupedOperations).forEach(([groupKey, data]) => {
        const clientName = data.operations[0]?.cliente_identificado || 'Cliente No Identificado';
        const isClientIdentified = clientName.toUpperCase() !== 'ILEGIBLE' && clientName !== 'Cliente No Identificado';
        const clientAccount = data.cuenta ? `(Cta: ${data.cuenta})` : '';
        
        // Cliente header
        pdf.setFontSize(11);
        pdf.setTextColor(0, 102, 153);
        pdf.text(`Cliente: ${clientName} ${clientAccount}`, 14, currentY);
        currentY += 6;
        
        // Tabla de operaciones del cliente
        const operationsData = data.operations.map((op: OperationDetail) => [
          op.id_opv,
          op.archivo_comprobante.length > 30 ? op.archivo_comprobante.substring(0, 27) + '...' : op.archivo_comprobante,
          op.estado,
          formatCurrency(op.monto),
          op.motivo_rechazo || op.notas || ''
        ]);
        
        autoTable(pdf, {
          startY: currentY,
          head: [['ID OPV', 'Comprobante', 'Estado', 'Monto', 'Notas']],
          body: operationsData,
          theme: 'striped',
          headStyles: { fillColor: [200, 200, 200], textColor: 0 },
          margin: { left: 14, right: 14 },
          styles: { fontSize: 8, cellPadding: 2 },
          columnStyles: {
            0: { cellWidth: 30 },
            1: { cellWidth: 50 },
            2: { cellWidth: 25 },
            3: { cellWidth: 25, halign: 'right' },
            4: { cellWidth: 'auto' }
          }
        });
        
        currentY = (pdf as any).lastAutoTable.finalY + 4;
        
        // Resumen del cliente si está identificado
        if (isClientIdentified) {
          const summaryRow = [
            ['Deuda Anterior', formatCurrency(data.summary.deuda_anterior)],
            ['Total Pagado', formatCurrency(data.summary.total_pagado)],
            ['Saldo Final', formatCurrency(data.summary.nuevo_saldo)]
          ];
          
          autoTable(pdf, {
            startY: currentY,
            body: summaryRow,
            theme: 'plain',
            margin: { left: 14, right: 14 },
            styles: { fontSize: 9, fontStyle: 'bold' },
            columnStyles: {
              0: { halign: 'right', cellWidth: 140 },
              1: { halign: 'right', cellWidth: 'auto', textColor: data.summary.nuevo_saldo && data.summary.nuevo_saldo <= 0 ? [34, 197, 94] : [220, 38, 38] }
            }
          });
          
          currentY = (pdf as any).lastAutoTable.finalY + 8;
        } else {
          currentY += 4;
        }
        
        // Agregar nueva página si es necesario
        if (currentY > 270) {
          pdf.addPage();
          currentY = 20;
        }
      });
      
      pdf.save(`reporte-opv-${sessionId}.pdf`);
      console.info('[OPV][PDF] PDF generated successfully');
      
    } catch (error) {
      console.error('[OPV][PDF] Error generating PDF:', error);
      alert('Error al generar el PDF. Por favor, intenta nuevamente.');
    }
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
              <h2 className="text-3xl font-bold text-[#006699] dark:text-[#ec0a8e]">Resultados de Validación</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Sesión: {report.detalle_operaciones[0]?.session_id}</p>
            </div>
            <div className="flex space-x-2">
                 <button
                    id="download-button"
                    onClick={handleDownloadPdf}
                    className="bg-[#ec0a8e] hover:bg-[#006699] text-white font-bold py-2 px-4 rounded-lg transition-colors inline-flex items-center"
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
            <h3 className="text-xl font-semibold mb-4 text-[#006699] dark:text-[#ec0a8e]">Detalle de Operaciones</h3>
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
                                        <td colSpan={6} className="px-6 py-3 text-sm font-bold text-[#006699] dark:text-[#ec0a8e]">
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

// ===============================================
// OPERATION RESULT TABLE (for search)
// ===============================================

interface OperationResultTableProps {
  operations: OperationDetail[];
  onRowClick: (operation: OperationDetail) => void;
  selectedOpId?: string;
}

const OperationResultTable: React.FC<OperationResultTableProps> = ({ operations, onRowClick, selectedOpId }) => {
  const formatCurrency = (amount: number | null) => {
    if (amount === null || amount === undefined) return 'N/A';
    return amount.toLocaleString('es-AR', { style: 'currency', currency: 'ARS' });
  };

  if (operations.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700">
        No hay operaciones para mostrar
      </div>
    );
  }

  return (
    <div className="overflow-x-auto bg-white dark:bg-gray-800/50 rounded-lg shadow border border-gray-200 dark:border-gray-700">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead className="bg-gray-50 dark:bg-gray-700">
          <tr>
            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">ID OPV</th>
            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Cliente</th>
            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Estado</th>
            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Monto</th>
            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Saldo Final</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
          {operations.map((op, index) => (
            <tr
              key={op.id_opv || `op-${index}`}
              onClick={() => onRowClick(op)}
              className={`cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
                selectedOpId === op.id_opv ? 'bg-[#ec0a8e]/10 dark:bg-[#ec0a8e]/20' : ''
              }`}
            >
              <td className="px-4 py-3 whitespace-nowrap text-sm font-mono text-gray-900 dark:text-gray-200">{op.id_opv}</td>
              <td className="px-4 py-3 text-sm text-gray-900 dark:text-gray-200">
                <div>{op.cliente_identificado}</div>
                {op.cuenta_cliente && <div className="text-xs text-gray-500 dark:text-gray-400">Cta: {op.cuenta_cliente}</div>}
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-sm">
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(op.estado)}`}>
                  {op.estado}
                </span>
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-sm font-mono text-gray-900 dark:text-gray-200">{formatCurrency(op.monto)}</td>
              <td className="px-4 py-3 whitespace-nowrap text-sm font-mono">
                {op.conciliacion_deuda?.nuevo_saldo !== null && op.conciliacion_deuda?.nuevo_saldo !== undefined ? (
                  <span className={op.conciliacion_deuda.nuevo_saldo <= 0 ? 'text-green-600 dark:text-green-400 font-semibold' : 'text-red-600 dark:text-red-400 font-semibold'}>
                    {formatCurrency(op.conciliacion_deuda.nuevo_saldo)}
                  </span>
                ) : (
                  <span className="text-gray-400 dark:text-gray-500">N/A</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// ===============================================
// STATEMENT VIEWER (for search)
// ===============================================

interface StatementViewerProps {
  fileUrl: string | null;
  isLoading: boolean;
  message: string;
  operation: OperationDetail | null;
}

const StatementViewer: React.FC<StatementViewerProps> = ({ fileUrl, isLoading, message, operation }) => {
  const formatCurrency = (amount: number | null) => {
    if (amount === null || amount === undefined) return 'N/A';
    return amount.toLocaleString('es-AR', { style: 'currency', currency: 'ARS' });
  };

  return (
    <div className="bg-white dark:bg-gray-800/50 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
      <h2 className="text-2xl font-semibold mb-4 text-[#ec0a8e]">Extracto Bancario</h2>

      {operation && (
        <div className="mb-4 p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg space-y-2">
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div><span className="font-semibold">ID:</span> {operation.id_opv}</div>
            <div><span className="font-semibold">Cliente:</span> {operation.cliente_identificado}</div>
            <div><span className="font-semibold">Monto:</span> {formatCurrency(operation.monto)}</div>
            <div><span className="font-semibold">Estado:</span> <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(operation.estado)}`}>{operation.estado}</span></div>
          </div>
          {operation.match_bancario?.descripcion_extracto && (
            <div className="text-sm pt-2 border-t border-gray-200 dark:border-gray-700">
              <span className="font-semibold">Descripción:</span> {operation.match_bancario.descripcion_extracto}
            </div>
          )}
        </div>
      )}

      {isLoading && (
        <div className="flex justify-center items-center py-12">
          <SpinnerIcon className="animate-spin h-8 w-8 text-[#ec0a8e]" />
        </div>
      )}

      {!isLoading && message && (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          {message}
        </div>
      )}

      {!isLoading && fileUrl && (
        <div className="border border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden" style={{ height: '600px' }}>
          <iframe
            src={fileUrl}
            className="w-full h-full"
            title="Extracto Bancario"
          />
        </div>
      )}
    </div>
  );
};

// ===============================================
// SEARCH VIEW COMPONENT
// ===============================================

const SearchView: React.FC = () => {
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
      const sessions = await opvApi.getSessions();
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
      const results = await opvApi.searchOperations(query);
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
      setStatementFileUrl(opvApi.getFileUrl(fileId));
    } catch (error) {
      console.error(error);
      setViewerMessage("No se pudo cargar el archivo del extracto.");
    } finally {
      setIsViewerLoading(false);
    }
  };

  const handleDeleteSession = async (sessionId: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Evitar que se abra/cierre el details
    
    if (!confirm('¿Está seguro de que desea eliminar esta sesión? Esta acción no se puede deshacer.')) {
      return;
    }

    try {
      await opvApi.deleteSession(sessionId);
      // Actualizar la lista de sesiones
      setRecentSessions(prev => prev.filter(s => s.sessionId !== sessionId));
      // Si la sesión eliminada tenía una operación seleccionada, limpiar
      if (selectedOperation?.session_id === sessionId) {
        setSelectedOperation(null);
        setStatementFileUrl(null);
        setViewerMessage("Seleccione una operación para ver el extracto.");
      }
    } catch (error) {
      console.error('Error eliminando sesión:', error);
      alert('Error al eliminar la sesión. Por favor, intente nuevamente.');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1 space-y-8">
        {/* Search Form */}
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por ID, cliente, sesión..."
            className="flex-grow w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ec0a8e] bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="bg-[#ec0a8e] hover:bg-[#006699] text-white font-bold py-2 px-4 rounded-lg transition-colors flex items-center justify-center disabled:bg-gray-400 min-w-[100px]"
          >
            {isLoading ? <SpinnerIcon className="animate-spin h-5 w-5" /> : 'Buscar'}
          </button>
        </form>

        {error && <p className="text-center text-red-500">{error}</p>}

        {/* Search Results */}
        {query.trim() && (
          <div>
            <h2 className="text-2xl font-semibold mb-4 text-[#ec0a8e]">Resultados</h2>
            {isLoading ? (
              <div className="flex justify-center py-8">
                <SpinnerIcon className="animate-spin h-8 w-8 text-[#ec0a8e]" />
              </div>
            ) : (
              <OperationResultTable
                operations={searchResults}
                onRowClick={handleSelectOperation}
                selectedOpId={selectedOperation?.id_opv}
              />
            )}
          </div>
        )}

        {/* Recent Sessions */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-[#ec0a8e]">Sesiones Recientes</h2>
          {isLoading && recentSessions.length === 0 ? (
            <div className="flex justify-center py-8">
              <SpinnerIcon className="animate-spin h-8 w-8 text-[#ec0a8e]" />
            </div>
          ) : null}
          {!isLoading && recentSessions.length === 0 ? (
            <p className="text-center text-gray-500 dark:text-gray-400 py-8 bg-white dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700">
              No hay sesiones guardadas.
            </p>
          ) : null}
          {recentSessions.map((session) => (
            <details
              key={session.sessionId}
              className="bg-white dark:bg-gray-800/50 p-4 rounded-lg shadow border border-gray-200 dark:border-gray-700 overflow-hidden"
            >
              <summary className="cursor-pointer font-semibold text-[#ec0a8e] flex justify-between items-center">
                <span>Sesión {session.sessionId}</span>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-normal text-gray-500 dark:text-gray-400">
                    {new Date(session.createdAt).toLocaleString('es-AR')}
                  </span>
                  <button
                    onClick={(e) => handleDeleteSession(session.sessionId, e)}
                    className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 transition-colors p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded cursor-pointer"
                    title="Eliminar sesión"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </div>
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
  );
};

// ===============================================
// VALIDATE VIEW COMPONENT
// ===============================================

interface ValidateViewProps {
  onValidationComplete: (report: ValidationReport) => void;
}

const ValidateView: React.FC<ValidateViewProps> = ({ onValidationComplete }) => {
  const [vouchers, setVouchers] = useState<VoucherWithMetadata[]>([]);
  const [bankStatements, setBankStatements] = useState<File[]>([]);
  const [debtReport, setDebtReport] = useState<File[]>([]);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleValidate = async () => {
    if (vouchers.length === 0 || bankStatements.length === 0 || debtReport.length === 0) {
      setError("Por favor, suba todos los archivos requeridos.");
      return;
    }

    const debtFile = debtReport[0];
    if (!debtFile) {
      setError("Archivo de deuda no válido.");
      return;
    }

    setError(null);
    setIsLoading(true);

    try {
      const jsonString = await validatePayments(vouchers, bankStatements, debtFile);

      // Clean the response from markdown code block
      const cleanedJsonString = jsonString.replace(/```json\n|```/g, '').trim();
      const reportData = JSON.parse(cleanedJsonString);

      // Save to backend FIRST (preserves exact Gemini estado)
      const formData = new FormData();
      formData.append('report', JSON.stringify(reportData));
      
      // Enviar archivos y metadata de comprobantes
      vouchers.forEach(v => formData.append('vouchers', v.file));
      formData.append('vouchersMetadata', JSON.stringify(vouchers.map(v => ({ fileName: v.file.name, clientName: v.clientName }))));
      
      bankStatements.forEach(f => formData.append('bankStatements', f));
      formData.append('debtReport', debtReport[0]);

      const { sessionCode } = await opvApi.createSession(formData);

      // Augment report with session info for display
      const augmentedReport: ValidationReport = {
        ...reportData,
        detalle_operaciones: reportData.detalle_operaciones.map((op: any, index: number) => ({
          ...op,
          id_opv: `${sessionCode}-OP${(index + 1).toString().padStart(4, '0')}`,
          session_id: sessionCode,
        }))
      };

      onValidationComplete(augmentedReport);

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

  return (
    <div>
      <div className="text-center mb-8">
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Sube los archivos para conciliar y validar pagos.
        </p>
      </div>

      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800/50 p-8 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <VoucherFileUpload
            id="vouchers"
            label="1. Comprobantes"
            description="IMG / PDF"
            acceptedFileTypes="image/*,application/pdf"
            onVouchersChange={setVouchers}
            vouchers={vouchers}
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
            className="w-full bg-[#ec0a8e] hover:bg-[#006699] text-white font-bold py-3 px-4 rounded-lg transition-colors flex items-center justify-center shadow-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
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
    </div>
  );
};

// ===============================================
// MAIN PAGE COMPONENT
// ===============================================

export default function OPVPage() {
  const [currentView, setCurrentView] = useState<'validate' | 'search'>('validate');
  const [result, setResult] = useState<ValidationReport | null>(null);

  // Cargar librería jsPDF al montar el componente
  useEffect(() => {
    if (!window.jspdf) {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const handleReset = () => {
    setResult(null);
    setCurrentView('validate');
  };

  const handleValidationComplete = (report: ValidationReport) => {
    setResult(report);
  };

  const handleViewChange = (view: 'validate' | 'search') => {
    setCurrentView(view);
    setResult(null); // Limpiar resultados al cambiar de vista
  };

  return (
    <>
      <main className="container mx-auto px-4 py-8 md:py-12">
        <OPVHeader currentView={currentView} onViewChange={handleViewChange} />

        {result ? (
          <ResultDisplay report={result} onReset={handleReset} />
        ) : (
          <>
            {currentView === 'validate' && (
              <ValidateView onValidationComplete={handleValidationComplete} />
            )}

            {currentView === 'search' && <SearchView />}
          </>
        )}
      </main>
    </>
  );
}
