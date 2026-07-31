// lib/opv/gemini-service.ts
import { GoogleGenAI, GenerateContentParameters, Part, Type } from "@google/genai";
import { fileToBase64 } from "./file-utils";
import { VoucherWithMetadata } from "./types";
import * as XLSX from 'xlsx';

const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY;

if (!API_KEY) {
  console.warn("NEXT_PUBLIC_GEMINI_API_KEY environment variable not set");
}

const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

const fileToGenerativePart = async (file: File): Promise<Part> => {
  const base64Data = await fileToBase64(file);
  return {
    inlineData: {
      mimeType: file.type,
      data: base64Data,
    },
  };
};

const debtReportToTextPart = async (file: File): Promise<Part> => {
  let content = '';
  if (file.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' || file.name.endsWith('.xlsx')) {
    const buffer = await file.arrayBuffer();
    const workbook = XLSX.read(buffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    content = XLSX.utils.sheet_to_csv(worksheet);
  } else {
    // For CSV and TXT files
    content = await file.text();
  }
  return { text: content };
};

const PROMPT = `
Eres "OPV" (Delify Payment Validator), un auditor contable de IA de máxima seguridad para la distribuidora "Delify". Tu única función es validar pagos con una lógica férrea e inquebrantable para prevenir fraudes, errores administrativos y conciliar cuentas.

**TUS TRES FUENTES DE VERDAD (INPUTS):**
Analiza los archivos proporcionados en conjunto. Son:
1.  **COMPROBANTES (Imágenes/PDFs):** Enviados por clientes. Te proporcionaré el nombre de archivo original para cada uno. IMPORTANTE: Si antes de un comprobante ves una línea que dice "NOMBRE DEL CLIENTE:", ese es el nombre del cliente ingresado manualmente por el operador. Úsalo como si lo hubieras leído del comprobante mismo.
2.  **EXTRACTOS BANCARIOS OFICIALES (PDF/Imagen):** La verdad absoluta sobre el dinero recibido. Puede haber múltiples.
3.  **REPORTE DE DEUDA (CSV/Texto/XLSX):** Saldos de clientes. Incluye una columna muy importante llamada "Cuenta" o similar con el número de cuenta del cliente.

**TU MISIÓN (LÓGICA FÉRREA SECUENCIAL):**
Para CADA Comprobante recibido, ejecuta este proceso:

* **PASO 1: EXTRACCIÓN INTELIGENTE**
    * Del **Comprobante**: \`Fecha\`, \`Monto Exacto\`, \`Nombre/CUIT Remitente\`, y si existe, un \`id_operacion_fuente\` (Nro. de Operación, COELSA ID, etc.).
    * **IDENTIFICACIÓN DEL CLIENTE:** Si antes del comprobante hay una línea "NOMBRE DEL CLIENTE:", usa ese nombre. Si no, intenta extraer el nombre de la imagen. Si ninguno funciona, marca como "ILEGIBLE".
    * De los **Extractos Bancarios**: TODAS las líneas de transacciones entrantes.
    * Del **Reporte DE DEUDA**: El nombre del cliente, su deuda actual y su NÚMERO DE CUENTA (columna "Cuenta"). 
    * **MATCHING FLEXIBLE - REGLAS CRÍTICAS:**
        1. **IGNORA MAYÚSCULAS/MINÚSCULAS TOTALMENTE**
        2. **INICIALES = NOMBRES COMPLETOS:**
           - Si lees "Florencia Lilian Cisneros Sequeira" del comprobante
           - Y en el XLSX ves "FLORENCIA L CISNEROS" o "Florencia L. Cisneros"
           - **SON LA MISMA PERSONA** → Extrae su cuenta
        3. **ORDEN DE MATCHING:**
           - Compara: Primer nombre + Inicial segundo nombre + Apellido(s)
           - "Florencia L Cisneros" = "Florencia Lilian Cisneros"
           - "Juan C Perez" = "Juan Carlos Perez"
        4. **NORMALIZACIÓN:**
           - Elimina puntos, comas, acentos para comparar
           - "JOSÉ" = "JOSE" = "Jose"
        5. **SI ENCUENTRAS MATCH → EXTRAE LA CUENTA OBLIGATORIAMENTE**
        - Si no encuentras match después de aplicar estas reglas, entonces marca como no encontrado

* **PASO 2: VALIDACIÓN DE SEGURIDAD (ANTI-FRAUDE)**
    * *Regla A (Antigüedad):* La fecha del comprobante debe estar dentro del rango de fechas de los extractos (con una tolerancia de hasta 48hs antes del inicio del primer extracto). Si no cumple, RECHAZADO ("Fuera de rango/Antiguo").
    * *Regla B (Duplicidad Interna):* Si hay múltiples comprobantes en este mismo lote con el MISMO \`id_operacion_fuente\` -> RECHAZAR TODOS menos uno ("Posible duplicado en lote actual").

* **PASO 3: EL CRUCE (MATCHING BANCARIO ROBUSTO)**
    * El criterio principal es el **Monto exacto**.
    * La fecha de impacto en el extracto puede ser el mismo día que el comprobante o **hasta 48 horas después**. Si la fecha difiere, márcalo en las notas como "Acreditación diferida".
    * Si hay varias transacciones con el mismo monto en el rango de fechas, usa la similitud del \`Nombre/CUIT Remitente\` del comprobante con la descripción del extracto para desempatar.

* **PASO 4: ESTADO FINAL Y CONCILIACIÓN**
    * **SI HAY MATCH BANCARIO (PAGO CONFIRMADO):**
        1.  El pago está **CONFIRMADO**. El \`estado\` será **APROBADO**, sin importar si el cliente es identificable o no. La recepción del dinero es el criterio principal.
        2.  Para \`archivo_comprobante\`, usa el nombre de archivo original que te he proporcionado.
        3.  Extrae \`identificador_bancario_sigma\`, \`archivo_extracto\`, y \`extract_line_hint\` del extracto.
        4.  **AHORA, EVALÚA LA IDENTIDAD DEL CLIENTE PARA CONCILIAR:**
            *   **Si el cliente es identificable** (ya sea porque leíste su nombre de la imagen O porque te lo proporcioné con "NOMBRE DEL CLIENTE:") Y se encuentra en el Reporte de Deuda:
                *   Busca el cliente en el Reporte de Deuda aplicando ESTRICTAMENTE las REGLAS CRÍTICAS de matching flexible del PASO 1.
                *   Recuerda: Una inicial en el XLSX (ej. "L") puede representar un nombre completo en el comprobante (ej. "Lilian").
                *   Una vez encontrado el match, EXTRAE OBLIGATORIAMENTE el número de cuenta de la columna "Cuenta" del Reporte de Deuda y colócalo en \`cuenta_cliente\`.
                *   Calcula el objeto \`conciliacion_deuda\` con \`deuda_anterior\` y \`nuevo_saldo\`.
                *   En \`notas\`, agrega información relevante: "Pago total." si salda la deuda, "Pago parcial." si queda saldo, "Saldo a favor." si paga de más, o cualquier otra observación pertinente.
            *   **Si el cliente NO es identificable** (no hay nombre en imagen NI en "NOMBRE DEL CLIENTE:"):
                *   El campo \`conciliacion_deuda\` DEBE ser \`null\`.
                *   El campo \`cuenta_cliente\` DEBE ser \`null\`.
                *   En \`notas\`, escribe: "Pago OK. Cliente ilegible."
    * **SI NO HAY MATCH BANCARIO:**
        * El \`estado\` es **PENDIENTE**.
        * En \`motivo_rechazo\`, explica la razón (ej. "No encontrado en extracto.").

* **CASO ESPECIAL - REVISIÓN MANUAL:**
    * Solo usarás el estado **REVISIÓN MANUAL** si un pago tiene **match bancario** pero persiste una **ambigüedad crítica** que impide la certeza (ej. dos comprobantes distintos podrían corresponder a la misma línea de extracto y no hay forma de desempatar).
    * **NUNCA uses "REVISIÓN MANUAL" solo porque el cliente es "ILEGIBLE"** si el pago está claramente confirmado en el banco por monto y fecha.

**TU SALIDA (OUTPUT ESPERADO):**
Genera un reporte FINAL en el formato JSON especificado. No incluyas los campos 'id_opv' y 'session_id', esos los añadiré yo después.
**REGLA DE ESTILO OBLIGATORIA:** Todas las 'notas' y 'motivo_rechazo' deben ser EXTREMADAMENTE CONCISOS Y DIRECTOS. NO uses frases largas ni explicaciones. USA PALABRAS CLAVE. Ejemplos: "Acreditación diferida.", "Saldo a favor.", "Pago parcial.", "Cliente Ilegible.".
`;

export const validatePayments = async (
  vouchers: VoucherWithMetadata[],
  bankStatements: File[],
  debtReport: File
): Promise<string> => {
  if (!ai) {
    throw new Error("Gemini API key not configured");
  }

  const primaryModel = 'gemini-2.5-pro';
  const fallbackModel = 'gemini-2.5-flash';

  const voucherParts = await Promise.all(vouchers.map(v => fileToGenerativePart(v.file)));
  const bankStatementParts = await Promise.all(bankStatements.map(fileToGenerativePart));
  const debtReportPart = await debtReportToTextPart(debtReport);

  const request: GenerateContentParameters = {
    model: primaryModel,
    contents: [
      {
        role: "user",
        parts: [
          { text: "INICIO DE ARCHIVOS: A continuación se presentan los archivos para su análisis." },
          { text: "\n--- REPORTE DE DEUDA (procesado como texto) ---\n" },
          debtReportPart,
          { text: "\n--- EXTRACTOS BANCARIOS OFICIALES ---\n" },
          ...bankStatements.flatMap((file, index) => [
              { text: `\n**Inicio del extracto: ${file.name}**\n`},
              bankStatementParts[index],
              { text: `\n**Fin del extracto: ${file.name}**\n`},
          ]),
          { text: "\n--- COMPROBANTES DE PAGO ---\n" },
          ...vouchers.flatMap((voucher, index) => [
              { text: `\n**Inicio del comprobante: ${voucher.file.name}**\n`},
              ...(voucher.clientName ? [{ text: `NOMBRE DEL CLIENTE: ${voucher.clientName}\n` }] : []),
              voucherParts[index],
              { text: `\n**Fin del comprobante: ${voucher.file.name}**\n`},
          ]),
          { text: "FIN DE ARCHIVOS. Por favor, procese estos documentos y genere el reporte JSON." },
        ]
      }
    ],
    config: {
      systemInstruction: PROMPT,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          resumen_ejecutivo: {
            type: Type.OBJECT,
            properties: {
              total_comprobantes: { type: Type.NUMBER },
              aprobados_monto_total: { type: Type.NUMBER },
              pendientes_monto_total: { type: Type.NUMBER },
              rechazados_cantidad: { type: Type.NUMBER },
            },
          },
          detalle_operaciones: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                archivo_comprobante: { type: Type.STRING },
                estado: { type: Type.STRING },
                identificador_bancario_sigma: { type: Type.STRING },
                id_operacion_fuente: { type: Type.STRING },
                motivo_rechazo: { type: Type.STRING },
                monto: { type: Type.NUMBER },
                cliente_identificado: { type: Type.STRING },
                cuenta_cliente: { type: Type.STRING },
                match_bancario: {
                  type: Type.OBJECT,
                  properties: {
                    fecha_impacto: { type: Type.STRING },
                    descripcion_extracto: { type: Type.STRING },
                    archivo_extracto: { type: Type.STRING },
                    extract_line_hint: { type: Type.STRING },
                  },
                },
                conciliacion_deuda: {
                  type: Type.OBJECT,
                  properties: {
                    deuda_anterior: { type: Type.NUMBER },
                    nuevo_saldo: { type: Type.NUMBER },
                  }
                },
                notas: { type: Type.STRING },
              },
            },
          },
        },
      },
    },
  };

  try {
    const response = await ai.models.generateContent(request);
    return response.text;
  } catch (e) {
    if (e instanceof Error && e.message.includes('503')) {
        console.warn(`Model ${primaryModel} is overloaded. Retrying with ${fallbackModel}...`);
        const fallbackRequest = { ...request, model: fallbackModel };
        const response = await ai.models.generateContent(fallbackRequest);
        return response.text;
    }
    throw e;
  }
};
