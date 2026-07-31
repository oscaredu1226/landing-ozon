import { FAQ, FAQCategory } from '../../../shared/domain/models';

export const faqCategories: Array<'Todas' | FAQCategory> = [
  'Todas',
  'Evaluación',
  'Tratamientos',
  'Ozonoterapia',
  'Sesiones',
  'Reservas',
  'Ubicación',
];

export const faqs: FAQ[] = [
  {
    question: '¿Qué es la terapia del dolor?',
    answer:
      'Es un área orientada a evaluar y acompañar a personas con distintos tipos de dolor. Incluye la valoración clínica, la orientación sobre alternativas de manejo y el seguimiento del paciente.',
    category: 'Evaluación',
  },
  {
    question: '¿Necesito una evaluación previa?',
    answer:
      'Sí. Cada tratamiento se recomienda después de una evaluación profesional que considera tus síntomas, antecedentes y estudios disponibles.',
    category: 'Evaluación',
  },
  {
    question: '¿Qué tipos de dolor atienden?',
    answer:
      'Atendemos consultas por dolor de espalda, cervical, articular, muscular, neuropático, dolor crónico, lesiones deportivas y dolor posterior a una cirugía, entre otras condiciones.',
    category: 'Tratamientos',
  },
  {
    question: '¿Todos los pacientes pueden recibir ozonoterapia?',
    answer:
      'No. Su indicación depende del diagnóstico, los antecedentes y la evaluación profesional de cada paciente. No se presenta como una alternativa universal.',
    category: 'Ozonoterapia',
  },
  {
    question: '¿Cuánto dura una sesión?',
    answer:
      'La duración se define durante la consulta, ya que depende del procedimiento indicado y de las características de cada caso.',
    category: 'Sesiones',
  },
  {
    question: '¿Cuántas sesiones puedo necesitar?',
    answer:
      'El número de sesiones se establece después de la evaluación y puede ajustarse según tu evolución y respuesta al tratamiento.',
    category: 'Sesiones',
  },
  {
    question: '¿Qué debo llevar a mi primera consulta?',
    answer:
      'Es útil llevar tu documento de identidad, informes médicos previos, resultados de estudios por imágenes y la lista de medicamentos que utilizas.',
    category: 'Evaluación',
  },
  {
    question: '¿Cómo puedo agendar una cita?',
    answer:
      'Puedes escribirnos por WhatsApp, llamarnos al 987 468 459 o completar el formulario de solicitud de cita disponible en este sitio web.',
    category: 'Reservas',
  },
  {
    question: '¿Dónde está ubicada la clínica?',
    answer:
      'Nos encontramos en Urb. Alto de la Luna G-2B, José Luis Bustamante y Rivero, a una cuadra de Pizzería Presto.',
    category: 'Ubicación',
  },
  {
    question: '¿Qué métodos de pago aceptan?',
    answer: 'Consulta los métodos de pago disponibles directamente con nuestro equipo.',
    category: 'Reservas',
  },
];

const homeFaqQuestions = [
  '¿Qué es la terapia del dolor?',
  '¿Necesito una evaluación previa?',
  '¿Qué tipos de dolor atienden?',
  '¿Todos los pacientes pueden recibir ozonoterapia?',
  '¿Cuánto dura una sesión?',
  '¿Cómo puedo agendar una cita?',
];

export const homeFaqs: FAQ[] = homeFaqQuestions
  .map((question) => faqs.find((faq) => faq.question === question))
  .filter((faq): faq is FAQ => Boolean(faq));
