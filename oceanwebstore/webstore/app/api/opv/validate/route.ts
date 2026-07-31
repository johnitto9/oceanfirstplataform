import { NextRequest, NextResponse } from 'next/server';

// Esta es una implementación simplificada.
// NOTA: Para usar Gemini real, necesitarás instalar @google/genai y configurar la API key

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const vouchers = formData.getAll('vouchers') as File[];
    const bankStatements = formData.getAll('bankStatements') as File[];
    const debtReport = formData.get('debtReport') as File;

    if (!vouchers.length || !bankStatements.length || !debtReport) {
      return NextResponse.json(
        { error: 'Faltan archivos requeridos' },
        { status: 400 }
      );
    }

    // TODO: Implementar integración real con Gemini 2.5 Pro
    // Por ahora, devolvemos datos mock para testing
    const mockReport = {
      resumen_ejecutivo: {
        total_comprobantes: vouchers.length,
        aprobados_monto_total: 50000,
        pendientes_monto_total: 10000,
        rechazados_cantidad: 1,
      },
      detalle_operaciones: vouchers.map((_, idx) => ({
        archivo_comprobante: `comprobante_${idx + 1}.pdf`,
        estado: idx % 3 === 0 ? 'APROBADO' : idx % 3 === 1 ? 'PENDIENTE' : 'RECHAZADO',
        identificador_bancario_sigma: `SIGMA${1000 + idx}`,
        id_operacion_fuente: `OP${1000 + idx}`,
        motivo_rechazo: idx % 3 === 2 ? 'No encontrado en extracto' : null,
        monto: 10000 + idx * 1000,
        cliente_identificado: `Cliente ${idx + 1}`,
        cuenta_cliente: `CTA${1000 + idx}`,
        match_bancario: idx % 3 !== 2 ? {
          fecha_impacto: new Date().toISOString().split('T')[0],
          descripcion_extracto: `Transferencia recibida`,
          archivo_extracto: bankStatements[0].name,
          extract_line_hint: `Línea ${idx + 1}`,
        } : null,
        conciliacion_deuda: idx % 3 === 0 ? {
          deuda_anterior: 20000,
          nuevo_saldo: 10000,
        } : null,
        notas: idx % 3 === 0 ? 'Pago OK' : null,
      })),
    };

    return NextResponse.json(mockReport);
  } catch (error) {
    console.error('Error en validación:', error);
    return NextResponse.json(
      { error: 'Error procesando la solicitud' },
      { status: 500 }
    );
  }
}

/*
  IMPLEMENTACIÓN REAL CON GEMINI (descomentareste código cuando esté listo):

  import { GoogleGenAI } from '@google/genai';

  const ai = new GoogleGenAI({
    apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY!
  });

  // ... convertir archivos a parts ...
  // ... usar el mismo PROMPT del servicio original ...
  // ... llamar a ai.models.generateContent() ...
*/
