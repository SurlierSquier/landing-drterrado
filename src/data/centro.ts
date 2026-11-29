import { perfil } from './perfil';

/**
 * Centro donde pasa consulta el doctor y cómo se pide cita.
 *
 * Hasta el 3 de enero de 2027: Irema (Gandia y Beniarbeig) y consulta online por correo.
 * Desde el 4 de enero de 2027 pasa a Instituto Bernabeu: ese día se cambia SOLO este archivo
 * (nombre, ubicación, web y forma de cita). No publicar nada de Instituto Bernabeu antes.
 */
export const centro = {
  nombre: 'Irema',
  descripcion: 'Centro de Medicina Reproductiva',
  ubicacion: 'Gandia y Beniarbeig',
  ubicacionCorta: 'Gandia',
  pais: 'España',
  web: 'https://www.irema.org/',
  webTexto: 'irema.org',
  consultaOnline: true,
  cita: {
    href: `mailto:${perfil.email}`,
    texto: 'Solicitar consulta por correo',
    explicacion:
      'Escríbeme para una consulta online, según el país en el que estés, o una cita presencial en Irema (Gandia y Beniarbeig).',
  },
} as const;
