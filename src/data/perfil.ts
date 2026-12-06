// Datos del médico.
export const perfil = {
  nombre: 'Guillermo Terrado',
  nombreCompleto: 'Dr. Guillermo Terrado',
  especialidad: 'Medicina Reproductiva',
  // La web anterior decía 30 y 35 años: se usa 30+ hasta confirmarlo.
  anosExperiencia: '30+',
  publicaciones: '300+',
  sociedades: ['SEF', 'ESHRE'],
  // Para los datos estructurados
  sociedadesCompletas: [
    { sigla: 'SEF', nombre: 'Sociedad Española de Fertilidad', web: 'https://www.sefertilidad.net/' },
    { sigla: 'ESHRE', nombre: 'European Society of Human Reproduction and Embryology', web: 'https://www.eshre.eu/' },
  ],
  // Las que se citan en «Sobre mí»
  especialidades: ['Obstetricia y Ginecología', 'Medicina Reproductiva'],
  formacion: ['Obstetricia y Ginecología', 'Medicina Reproductiva', 'Laparoscopia', 'Ecografía', 'MSL'],
  paises: 'Argentina y España',
  cita: 'Considero fundamental una atención personalizada y empática hacia cada paciente.',
  email: 'dr.guillermoterrado@gmail.com',
  redes: {
    instagram: { url: 'https://www.instagram.com/drterrado/', usuario: '@drterrado' },
    linkedin: { url: 'https://www.linkedin.com/in/drterrado/' },
  },
  reproducia: 'https://reproducia.com/',
} as const;
