import { db } from './database';

export const initDatabase = async () => {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS reportes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT NOT NULL,
      descripcion TEXT NOT NULL,
      categoria TEXT NOT NULL,
      fecha TEXT NOT NULL
    );
  `);
};