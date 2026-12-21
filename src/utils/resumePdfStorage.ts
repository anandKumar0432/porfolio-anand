const DB_NAME = 'anand_portfolio_assets';
const STORE_NAME = 'files';
const RESUME_KEY = 'uploaded_resume_pdf';

export interface StoredResumePdf {
  name: string;
  size: number;
  updatedAt: string;
  blob: Blob;
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Failed to open IndexedDB'));
  });
}

export async function saveUploadedResumePdf(file: File): Promise<StoredResumePdf> {
  const record: StoredResumePdf = {
    name: file.name,
    size: file.size,
    updatedAt: new Date().toISOString(),
    blob: file,
  };
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(record, RESUME_KEY);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error || new Error('Failed to save PDF'));
  });
  db.close();
  return record;
}

export async function loadUploadedResumePdf(): Promise<StoredResumePdf | null> {
  try {
    const db = await openDb();
    const record = await new Promise<StoredResumePdf | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(RESUME_KEY);
      req.onsuccess = () => resolve((req.result as StoredResumePdf) || null);
      req.onerror = () => reject(req.error || new Error('Failed to read PDF'));
    });
    db.close();
    return record;
  } catch {
    return null;
  }
}

export async function clearUploadedResumePdf(): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(RESUME_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error || new Error('Failed to clear PDF'));
    });
    db.close();
  } catch {
    // Ignore
  }
}
