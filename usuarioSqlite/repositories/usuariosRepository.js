import { obtenerBaseDeDatos } from '../database/database';

export const obtenerTodos = async () => {
  const db = await obtenerBaseDeDatos();
  const filas = await db.getAllAsync('SELECT * FROM usuarios ORDER BY id');
  return filas.map((fila) => ({
    id: String(fila.id),
    nombre: fila.nombre,
    edad: fila.edad,
  }));
};

export const insertar = async (nombre, edad) => {
  const db = await obtenerBaseDeDatos();
  await db.runAsync(
    'INSERT INTO usuarios (nombre, edad) VALUES (?, ?)',
    [nombre, edad]
  );
};

export const actualizar = async (id, nombre, edad) => {
  const db = await obtenerBaseDeDatos();
  await db.runAsync(
    'UPDATE usuarios SET nombre = ?, edad = ? WHERE id = ?',
    [nombre, edad, Number(id)]
  );
};

export const eliminar = async (id) => {
  const db = await obtenerBaseDeDatos();
  await db.runAsync('DELETE FROM usuarios WHERE id = ?', [Number(id)]);
};