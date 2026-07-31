// OPV Types

export interface VoucherWithMetadata {
  file: File;
  clientName?: string; // Metadata opcional ingresada manualmente por el operador
}

export interface MatchBancario {
  fecha_impacto: string | null;
  descripcion_extracto: string | null;
  archivo_extracto: string | null;
  extract_line_hint: string | null;
  file_id?: string | null;
}

export interface ConciliacionDeuda {
  deuda_anterior: number | null;
  nuevo_saldo: number | null;
}

export interface OperationDetail {
  id_opv: string;
  session_id: string;
  archivo_comprobante: string;
  estado: string;
  identificador_bancario_sigma: string | null;
  id_operacion_fuente: string | null;
  motivo_rechazo: string | null;
  monto: number;
  cliente_identificado: string;
  cuenta_cliente: string | null;
  match_bancario: MatchBancario | null;
  conciliacion_deuda: ConciliacionDeuda | null;
  notas: string | null;
}

export interface ResumenEjecutivo {
  total_comprobantes: number;
  aprobados_monto_total: number;
  pendientes_monto_total: number;
  rechazados_cantidad: number;
}

export interface ValidationReport {
  resumen_ejecutivo: ResumenEjecutivo;
  detalle_operaciones: OperationDetail[];
}

export interface ClientSummary {
  deuda_anterior: number | null;
  total_pagado: number;
  nuevo_saldo: number | null;
}

export type GroupedOperations = {
  [clientName: string]: {
    operations: OperationDetail[];
    summary: ClientSummary;
    cuenta: string | null;
  };
};
