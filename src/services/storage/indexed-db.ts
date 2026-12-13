
import { ChartifyProject } from "../../core/types/project";
import { ChartifyError } from "../../core/types/errors";
import { StorageAdapter } from "./storage.types";

const DB_NAME = "ChartifyDB";
const DB_VERSION = 1;
const STORE_NAME = "projects";

export class IndexedDBStorage implements StorageAdapter {
  private database: Promise<IDBDatabase>;

  constructor() {
    this.database = this.openDatabase();
  }

  private openDatabase(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = () => {
        const db = request.result;

        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, {
            keyPath: "id",
          });
        }
      };

      request.onsuccess = () => resolve(request.result);

      request.onerror = () => {
        reject(
          new ChartifyError(
            "STORAGE_ERROR",
            "Failed to open IndexedDB.",
            request.error
          )
        );
      };
    });
  }

  async saveProject(project: ChartifyProject): Promise<void> {
    const db = await this.database;

    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, "readwrite");

      transaction.objectStore(STORE_NAME).put(project);

      transaction.oncomplete = () => resolve();

      transaction.onerror = () => reject(
        new ChartifyError(
          "STORAGE_ERROR",
          "Failed to save project.",
          transaction.error
        )
      );
    });
  }

  async getProject(id: string): Promise<ChartifyProject | null> {
    const db = await this.database;

    return new Promise((resolve, reject) => {
      const request = db
        .transaction(STORE_NAME, "readonly")
        .objectStore(STORE_NAME)
        .get(id);

      request.onsuccess = () => {
        resolve(request.result ?? null);
      };

      request.onerror = () => reject(request.error);
    });
  }

  async getAllProjects(): Promise<ChartifyProject[]> {
    const db = await this.database;

    return new Promise((resolve, reject) => {
      const request = db
        .transaction(STORE_NAME, "readonly")
        .objectStore(STORE_NAME)
        .getAll();

      request.onsuccess = () => resolve(request.result);

      request.onerror = () => reject(request.error);
    });
  }

  async deleteProject(id: string): Promise<void> {
    const db = await this.database;

    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, "readwrite");

      transaction.objectStore(STORE_NAME).delete(id);

      transaction.oncomplete = () => resolve();

      transaction.onerror = () => reject(
        new ChartifyError(
          "STORAGE_ERROR",
          "Failed to delete project.",
          transaction.error
        )
      );
    });
  }
}
