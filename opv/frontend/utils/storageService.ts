// utils/storageService.ts
import { ValidationReport, StoredFile, StoredSession, OperationDetail } from '../types';

const DB_NAME = 'opv-sessions-db';
const DB_VERSION = 1;
const SESSIONS_STORE_NAME = 'sessions';
const FILES_STORE_NAME = 'files';
const SESSION_COUNTER_KEY = 'opv_session_counter';

interface InputFiles {
    vouchers: File[];
    bankStatements: File[];
    debtReport: File;
}

// Function to open the IndexedDB
const openDB = (): Promise<IDBDatabase> => {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onerror = () => reject(new Error("Error opening DB"));
        request.onsuccess = () => resolve(request.result);

        request.onupgradeneeded = (event) => {
            const db = (event.target as IDBOpenDBRequest).result;
            if (!db.objectStoreNames.contains(SESSIONS_STORE_NAME)) {
                db.createObjectStore(SESSIONS_STORE_NAME, { keyPath: 'sessionId' });
            }
            if (!db.objectStoreNames.contains(FILES_STORE_NAME)) {
                db.createObjectStore(FILES_STORE_NAME, { keyPath: 'key' });
            }
        };
    });
};

const saveFile = async (db: IDBDatabase, file: File, sessionId: string, type: 'voucher' | 'statement' | 'debt'): Promise<string> => {
    return new Promise((resolve, reject) => {
        const key = `${sessionId}:${type}:${file.name}-${Math.random()}`;
        const storedFile: StoredFile = {
            key,
            name: file.name,
            type: file.type,
            blob: file, // Store the actual Blob/File object
        };

        const transaction = db.transaction(FILES_STORE_NAME, 'readwrite');
        const store = transaction.objectStore(FILES_STORE_NAME);
        const request = store.put(storedFile);

        request.onsuccess = () => resolve(key);
        request.onerror = () => reject(new Error("Error saving file"));
    });
};

const getNextSessionId = (): string => {
    let currentCounter = parseInt(localStorage.getItem(SESSION_COUNTER_KEY) || '0', 10);
    currentCounter++;
    localStorage.setItem(SESSION_COUNTER_KEY, currentCounter.toString());
    return `S${currentCounter.toString().padStart(5, '0')}`;
};


export const saveValidationSession = async (
    report: ValidationReport,
    files: InputFiles
): Promise<ValidationReport> => {
    const db = await openDB();

    const sessionId = getNextSessionId();
    const createdAt = new Date().toISOString();

    // Augment the report with unique IDs
    const augmentedOperations = report.detalle_operaciones.map((op, index) => ({
        ...op,
        id_opv: `${sessionId}-OP${(index + 1).toString().padStart(4, '0')}`,
        session_id: sessionId,
    }));
    const augmentedReport: ValidationReport = {
        ...report,
        detalle_operaciones: augmentedOperations,
    };
    
    // Save files and get their keys
    const voucherMetas = await Promise.all(
        files.vouchers.map(async (file) => ({
            name: file.name,
            blobKey: await saveFile(db, file, sessionId, 'voucher'),
        }))
    );
    const bankStatementMetas = await Promise.all(
        files.bankStatements.map(async (file) => ({
            name: file.name,
            blobKey: await saveFile(db, file, sessionId, 'statement'),
        }))
    );
    const debtReportMeta = {
        name: files.debtReport.name,
        blobKey: await saveFile(db, files.debtReport, sessionId, 'debt'),
    };

    // Create the session object to store
    const sessionToStore: StoredSession = {
        sessionId,
        createdAt,
        inputs: {
            vouchers: voucherMetas,
            debtReport: debtReportMeta,
            bankStatements: bankStatementMetas,
        },
        report: augmentedReport,
    };

    // Save the session
    await new Promise<void>((resolve, reject) => {
        const transaction = db.transaction(SESSIONS_STORE_NAME, 'readwrite');
        const store = transaction.objectStore(SESSIONS_STORE_NAME);
        const request = store.put(sessionToStore);

        request.onsuccess = () => resolve();
        request.onerror = () => reject(new Error("Error saving session"));
    });
    
    db.close();

    return augmentedReport;
};


export const getAllSessions = async (): Promise<StoredSession[]> => {
    const db = await openDB();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(SESSIONS_STORE_NAME, 'readonly');
        const store = transaction.objectStore(SESSIONS_STORE_NAME);
        const request = store.getAll();

        request.onsuccess = () => {
             // Sort by creation date, newest first
            const sortedSessions = request.result.sort((a: StoredSession, b: StoredSession) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
            resolve(sortedSessions);
        }
        request.onerror = () => reject(new Error("Error fetching sessions"));

        transaction.oncomplete = () => db.close();
    });
};

export const getSessionById = async (sessionId: string): Promise<StoredSession | undefined> => {
    const db = await openDB();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(SESSIONS_STORE_NAME, 'readonly');
        const store = transaction.objectStore(SESSIONS_STORE_NAME);
        const request = store.get(sessionId);

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(new Error("Error fetching session"));
        
        transaction.oncomplete = () => db.close();
    });
};

export const getFileByKey = async (key: string): Promise<StoredFile | undefined> => {
    const db = await openDB();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(FILES_STORE_NAME, 'readonly');
        const store = transaction.objectStore(FILES_STORE_NAME);
        const request = store.get(key);

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(new Error("Error fetching file"));

        transaction.oncomplete = () => db.close();
    });
};

export const searchOperations = async (query: string): Promise<OperationDetail[]> => {
    if (!query.trim()) return [];
    
    const sessions = await getAllSessions();
    const lowerCaseQuery = query.toLowerCase();
    const results: OperationDetail[] = [];

    for (const session of sessions) {
        for (const op of session.report.detalle_operaciones) {
            const matches =
                op.id_opv?.toLowerCase().includes(lowerCaseQuery) ||
                op.session_id?.toLowerCase().includes(lowerCaseQuery) ||
                op.cliente_identificado?.toLowerCase().includes(lowerCaseQuery) ||
                op.archivo_comprobante?.toLowerCase().includes(lowerCaseQuery) ||
                op.monto?.toString().includes(lowerCaseQuery) ||
                op.id_operacion_fuente?.toLowerCase().includes(lowerCaseQuery);

            if (matches) {
                results.push(op);
            }
        }
    }
    return results;
};