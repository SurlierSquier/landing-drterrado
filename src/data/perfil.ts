// Datos del médico. Lo marcado como PENDIENTE debe confirmarlo el Dr. Terrado.
export const perfil = {
  nombre: 'Guillermo Terrado',
  nombreCompleto: 'Dr. Guillermo Terrado',
  especialidad: 'Medicina Reproductiva',
  // La web anterior decía 30 y 35 años: se usa 30+ hasta confirmarlo.
  anosExperiencia: '30+',
  publicaciones: '300+',
  sociedades: ['SEF', 'ESHRE'],
  formacion: ['Obstetricia y Ginecología', 'Medicina Reproductiva', 'Laparoscopia', 'Ecografía', 'MSL'],
  paises: 'Argentina y España',
  // PENDIENTE: número de colegiado (obligatorio, art. 90 del Código de Deontología Médica).
  colegiado: '[PENDIENTE]',
  cita: 'Considero fundamental una atención personalizada y empática hacia cada paciente.',
  email: 'dr.guillermoterrado@gmail.com',
  redes: {
    instagram: { url: 'https://www.instagram.com/drterrado/', usuario: '@drterrado' },
    linkedin: { url: 'https://www.linkedin.com/in/drterrado/' },
  },
  reproducia: 'https://reproducia.com/',
} as const;
