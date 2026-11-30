import type { ImageMetadata } from 'astro';
import igenomix from '@assets/ponencias/igenomix-consejo-genetico.jpg';
import eshre from '@assets/ponencias/eshre-40-annual-meeting.jpg';
import poster from '@assets/ponencias/congreso-poster.jpg';
import { centro } from './centro';

// «Tu momento»: tres puertas de entrada según la situación del paciente.
export const momentos = [
  {
    numero: '01',
    titulo: 'Busco un embarazo',
    texto: 'Si llevas tiempo intentándolo, empezamos por entender por qué, sin pruebas que no necesitas.',
    tono: 'tinta',
  },
  {
    numero: '02',
    titulo: 'Quiero preservar mi fertilidad',
    texto: 'Vitrificar óvulos para ganar tiempo, con expectativas claras desde el primer día.',
    tono: 'blanco',
  },
  {
    numero: '03',
    titulo: 'Necesito una segunda opinión',
    texto: 'Si un tratamiento no ha funcionado, revisamos juntos tu caso con otros ojos.',
    tono: 'melocoton',
  },
] as const;

// PROPUESTA: principios pendientes de validar con el doctor.
export const principios = [
  { titulo: 'Escuchar primero', texto: 'Tu historia, tus dudas y lo que esperas, antes que cualquier prueba.', icono: 'nucleo' },
  { titulo: 'Explicar con claridad', texto: 'Qué sabemos, qué no y qué opciones reales tienes.', icono: 'anillo' },
  { titulo: 'Decidir juntos', texto: 'El plan es tuyo: lo construimos paso a paso.', icono: 'noche' },
] as const;

// PROPUESTA: áreas pendientes de confirmar con el doctor.
export const areas = [
  { numero: '01', titulo: 'Estudio de fertilidad', texto: 'Entender qué ocurre y por dónde empezar.' },
  { numero: '02', titulo: 'Reproducción asistida', texto: 'Inseminación, FIV y donación de gametos, con un plan para cada caso.' },
  { numero: '03', titulo: 'Preservación de la fertilidad', texto: 'Vitrificación de óvulos por motivos médicos o personales.' },
  { numero: '04', titulo: 'Consejo genético', texto: 'Valoración del riesgo genético y de las pruebas disponibles.' },
] as const;

export const ponencias: { etiqueta: string; titulo: string; imagen: ImageMetadata; alt: string; posicion?: string }[] = [
  {
    etiqueta: 'Ponencia en Igenomix',
    titulo: 'Consejo genético en Medicina Reproductiva',
    imagen: igenomix,
    alt: 'El Dr. Terrado en el escenario durante una mesa sobre consejo genético en medicina reproductiva',
  },
  {
    etiqueta: 'Congreso anual de ESHRE',
    titulo: '40th Annual Meeting',
    imagen: eshre,
    alt: 'Acreditación del Dr. Terrado en el 40.º congreso anual de ESHRE',
  },
  {
    etiqueta: 'Póster en congreso',
    titulo: 'Presentación de un trabajo científico',
    imagen: poster,
    alt: 'El Dr. Terrado junto a su póster científico en un congreso',
    posicion: '30% 40%',
  },
];

export const preguntas = [
  {
    pregunta: '¿Puedo hacer la consulta online?',
    respuesta: 'Sí. Coordino consultas virtuales por correo, según el país en el que te encuentres.',
  },
  {
    pregunta: '¿Dónde es la consulta presencial?',
    respuesta: `En ${centro.nombre}, ${centro.descripcion.toLowerCase()} en ${centro.ubicacion}.`,
  },
  {
    pregunta: '¿Qué llevo a la primera consulta?',
    respuesta: 'Los informes, analíticas y ecografías que tengas, aunque sean antiguos. Si no tienes ninguno, empezamos desde cero.',
  },
  {
    pregunta: '¿Respondes dudas fuera de la consulta?',
    respuesta: 'Cada jueves respondo preguntas en directo en Instagram, en @drterrado. Para tu caso concreto, mejor una consulta.',
  },
] as const;
