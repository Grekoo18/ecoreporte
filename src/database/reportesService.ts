import { db } from './database';

export interface Reporte {
  id: number;
  titulo: string;
  descripcion: string;
  categoria: string;
  fecha: string;
}

// Guardar un reporte
export const guardarReporte = async (
  titulo: string,
  descripcion: string,
  categoria: string
) => {
  const fecha = new Date().toLocaleDateString('es-EC');

  await db.runAsync(
    `INSERT INTO reportes (titulo, descripcion, categoria, fecha)
     VALUES (?, ?, ?, ?)`,
    [titulo, descripcion, categoria, fecha]
  );
};

// Consultar todos los reportes
export const obtenerReportes = async (): Promise<Reporte[]> => {
  return await db.getAllAsync<Reporte>(
    'SELECT * FROM reportes ORDER BY id DESC'
  );
};

// Filtrar reportes por categoría
export const filtrarPorCategoria = async (
  categoria: string
): Promise<Reporte[]> => {
  return await db.getAllAsync<Reporte>(
    'SELECT * FROM reportes WHERE categoria = ? ORDER BY id DESC',
    [categoria]
  );
};