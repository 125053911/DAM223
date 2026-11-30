import { obtenerTodos, insertar, actualizar, eliminar } from '../repositories/usuariosRepository';

export const validarUsuario = (nombre, edad) => {
  if (nombre.trim() === '') {
    return 'El nombre es obligatorio.';
  }
  if (edad.trim() === '') {
    return 'La edad es obligatoria.';
  }
  if (isNaN(edad)) {
    return 'La edad debe ser un número.';
  }
  if (Number(edad) < 1 || Number(edad) > 100) {
    return 'La edad debe estar entre 1 y 100.';
  }
  return '';
};

export const obtenerUsuarios = async () => {
  return await obtenerTodos();
};

export const agregarUsuario = async (nombre, edad) => {
  const error = validarUsuario(nombre, edad);
  if (error !== '') {
    throw new Error(error);
  }
  await insertar(nombre.trim(), Number(edad));
};

export const actualizarUsuario = async (id, nombre, edad) => {
  const error = validarUsuario(nombre, edad);
  if (error !== '') {
    throw new Error(error);
  }
  await actualizar(id, nombre.trim(), Number(edad));
};

export const eliminarUsuario = async (id) => {
  await eliminar(id);
};