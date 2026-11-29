export interface Edit {
  id: string;
  name: string;
  created: number;
}
export function database(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('angular-classroom-edits', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('edits', { keyPath: 'id' });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
export async function queueEdit(edit: Edit) {
  const db = await database();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction('edits', 'readwrite');
    tx.objectStore('edits').put(edit);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}
export async function edits(): Promise<Edit[]> {
  const db = await database();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('edits');
    const request = tx.objectStore('edits').getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    tx.oncomplete = () => db.close();
  });
}
export async function removeEdit(id: string) {
  const db = await database();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction('edits', 'readwrite');
    tx.objectStore('edits').delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}
