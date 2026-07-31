import { BenefitItem, ProcessStep } from '../../../shared/domain/models';

export const careProcess: ProcessStep[] = [
  {
    step: 1,
    title: 'Agenda tu cita',
    description: 'Solicita una evaluación por WhatsApp, teléfono o a través del formulario.',
    image: 'assets/agenda-cita.png',
  },
  {
    step: 2,
    title: 'Evaluación',
    description: 'Revisamos tus antecedentes, síntomas y estudios previos si los tuvieras.',
    image: 'assets/evaluacion.png',
  },
  {
    step: 3,
    title: 'Plan personalizado',
    description: 'Te explicamos las alternativas disponibles de acuerdo con tu diagnóstico.',
    image: 'assets/plan-personalizado.png',
  },
  {
    step: 4,
    title: 'Inicia tu tratamiento',
    description: 'El tratamiento se realiza según la indicación profesional de tu caso.',
    image: 'assets/inicia-tratamiento.png',
  },
  {
    step: 5,
    title: 'Seguimiento',
    description: 'Revisamos tu evolución y ajustamos el plan cuando sea necesario.',
    image: 'assets/seguimiento.png',
  },
];

export const treatmentPlanProcess: ProcessStep[] = [
  {
    step: 1,
    title: 'Agenda tu evaluación',
    description: 'Coordinamos una cita para conocer tu caso con el tiempo necesario.',
    image: 'assets/agenda-cita.png',
  },
  {
    step: 2,
    title: 'Evaluación especializada',
    description: 'Analizamos tus síntomas, antecedentes y limitaciones funcionales.',
    image: 'assets/evaluacion.png',
  },
  {
    step: 3,
    title: 'Diagnóstico responsable',
    description: 'Definimos una orientación clínica basada en la información disponible.',
    image: 'assets/plan-personalizado.png',
  },
  {
    step: 4,
    title: 'Plan de tratamiento',
    description: 'Proponemos alternativas terapéuticas explicando objetivos y recomendaciones.',
    image: 'assets/plan-personalizado.png',
  },
  {
    step: 5,
    title: 'Ejecución y seguimiento',
    description: 'Realizamos el procedimiento indicado y acompañamos cada etapa.',
    image: 'assets/inicia-tratamiento.png',
  },
  {
    step: 6,
    title: 'Evaluación de la evolución',
    description: 'Revisamos tu respuesta al tratamiento y ajustamos el plan si corresponde.',
    image: 'assets/seguimiento.png',
  },
];

export const confirmationNextSteps: ProcessStep[] = [
  {
    step: 1,
    title: 'Revisamos tu información',
    description: 'El equipo revisaría los datos enviados en el formulario.',
    image: 'assets/plan-personalizado.png',
  },
  {
    step: 2,
    title: 'Nos comunicaríamos contigo',
    description: 'Te contactaríamos por el número indicado para conversar sobre tu caso.',
    image: 'assets/comunicacion-clara.png',
  },
  {
    step: 3,
    title: 'Confirmaríamos fecha y horario',
    description: 'Verificaríamos la disponibilidad según la agenda de la clínica.',
    image: 'assets/agenda-cita.png',
  },
  {
    step: 4,
    title: 'Te acompañaríamos durante el proceso',
    description: 'Recibirías orientación antes, durante y después de la evaluación.',
    image: 'assets/seguimiento.png',
  },
];

export const benefits: BenefitItem[] = [
  {
    title: 'Evaluación personalizada',
    description: 'Analizamos tus antecedentes, síntomas y necesidades particulares.',
    icon: 'ClipboardList',
  },
  {
    title: 'Atención profesional',
    description: 'Cada recomendación se realiza después de una valoración individual.',
    icon: 'Stethoscope',
  },
  {
    title: 'Comunicación clara',
    description: 'Explicamos cada procedimiento, sus objetivos y recomendaciones.',
    icon: 'MessagesSquare',
  },
  {
    title: 'Seguimiento continuo',
    description: 'Revisamos tu evolución y ajustamos el plan cuando sea necesario.',
    icon: 'LineChart',
  },
];
