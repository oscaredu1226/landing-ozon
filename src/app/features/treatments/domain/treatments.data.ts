import { ProcessStep, Treatment } from '../../../shared/domain/models';

export const MEDICAL_NOTICE =
  'La indicación depende de una evaluación profesional. La respuesta al tratamiento puede variar de una persona a otra.';

export const TREATMENTS_NOTICE =
  'La indicación de cada tratamiento dependerá de la evaluación profesional, el diagnóstico y la condición particular del paciente.';

const commonProcess: ProcessStep[] = [
  {
    step: 1,
    title: 'Evaluación inicial',
    description: 'Revisamos tus antecedentes, síntomas y estudios previos disponibles.',
  },
  {
    step: 2,
    title: 'Indicación profesional',
    description: 'Se determina si el procedimiento puede ser una alternativa adecuada para tu caso.',
  },
  {
    step: 3,
    title: 'Explicación del procedimiento',
    description: 'Explicamos en qué consiste, sus objetivos, cuidados y recomendaciones.',
  },
  {
    step: 4,
    title: 'Realización de la sesión',
    description: 'El procedimiento se realiza en consultorio siguiendo protocolos de bioseguridad.',
  },
  {
    step: 5,
    title: 'Control y seguimiento',
    description: 'Evaluamos tu evolución y ajustamos el plan cuando sea necesario.',
  },
];

const commonSidebar = [
  { label: 'Modalidad', value: 'Ambulatoria, en consultorio' },
  { label: 'Duración estimada', value: 'Se define durante la evaluación' },
  { label: 'Número de sesiones', value: 'Depende de cada caso' },
  { label: 'Requisito previo', value: 'Evaluación profesional' },
];

export const treatments: Treatment[] = [
  {
    slug: 'ozonoterapia',
    name: 'Ozonoterapia',
    icon: 'Wind',
    shortDescription:
      'Procedimiento que utiliza una mezcla controlada de oxígeno y ozono médico como parte del manejo del dolor.',
    intro:
      'La ozonoterapia utiliza una mezcla controlada de oxígeno y ozono médico como parte de determinados procedimientos para el manejo del dolor.',
    what: 'Es un procedimiento médico en el que se emplea una mezcla de oxígeno y ozono en concentraciones controladas. Su uso se define caso por caso y siempre después de una evaluación profesional. No se considera un tratamiento universal ni sustituye otras indicaciones médicas.',
    help: [
      'Puede formar parte de un plan orientado al manejo del dolor.',
      'Se emplea como complemento de otras indicaciones terapéuticas.',
      'Su objetivo se define de acuerdo con el diagnóstico de cada paciente.',
      'Los resultados pueden variar entre pacientes.',
    ],
    how: [
      'Se realiza una evaluación clínica previa.',
      'Se explican los objetivos, alcances y recomendaciones del procedimiento.',
      'La aplicación se realiza en consultorio con material estéril de un solo uso.',
      'Se brindan indicaciones posteriores y se programa un control.',
    ],
    indicatedFor: [
      'Personas con dolor musculoesquelético evaluado previamente.',
      'Pacientes en quienes el profesional considere apropiada esta alternativa.',
      'Casos en los que se busca complementar un plan de manejo del dolor.',
      'La indicación dependerá del diagnóstico y antecedentes del paciente.',
    ],
    sidebar: commonSidebar,
    process: commonProcess,
    faqs: [
      {
        question: '¿Todos los pacientes pueden recibir ozonoterapia?',
        answer:
          'No. Su indicación depende de la evaluación profesional, el diagnóstico y los antecedentes de cada paciente.',
      },
      {
        question: '¿La ozonoterapia cura el dolor?',
        answer:
          'No se presenta como una cura. Se trata de una alternativa que puede formar parte de un plan de manejo del dolor, y la respuesta puede variar entre personas.',
      },
      {
        question: '¿Cuántas sesiones se necesitan?',
        answer:
          'El número de sesiones se define después de la evaluación y depende de la condición y respuesta de cada paciente.',
      },
    ],
  },
  {
    slug: 'terapia-neural',
    name: 'Terapia neural',
    icon: 'Waves',
    shortDescription:
      'Alternativa terapéutica que puede considerarse dentro de un plan de manejo del dolor, según evaluación.',
    intro:
      'La terapia neural es una alternativa que puede considerarse dentro del manejo del dolor, siempre después de una evaluación profesional.',
    what: 'Consiste en la aplicación de sustancias en puntos determinados, según criterio médico, como parte de un abordaje del dolor. Su indicación se establece de manera individual.',
    help: [
      'Puede integrarse a un plan de manejo del dolor.',
      'Se orienta a objetivos definidos durante la evaluación.',
      'Se acompaña de recomendaciones y controles posteriores.',
      'Los resultados pueden variar entre pacientes.',
    ],
    how: [
      'Evaluación clínica y revisión de antecedentes.',
      'Explicación del procedimiento y de sus recomendaciones.',
      'Aplicación en consultorio con material estéril.',
      'Control posterior para revisar la evolución.',
    ],
    indicatedFor: [
      'Pacientes con dolor evaluado previamente por el especialista.',
      'Casos en los que el profesional considere apropiada esta alternativa.',
      'La indicación dependerá del diagnóstico y antecedentes del paciente.',
    ],
    sidebar: commonSidebar,
    process: commonProcess,
    faqs: [
      {
        question: '¿Requiere una evaluación previa?',
        answer: 'Sí. Toda indicación se realiza después de una evaluación profesional.',
      },
      {
        question: '¿Es un tratamiento para cualquier tipo de dolor?',
        answer:
          'No. Cada caso se analiza de manera individual y no todas las condiciones tienen la misma indicación.',
      },
    ],
  },
  {
    slug: 'infiltraciones',
    name: 'Infiltraciones',
    icon: 'Syringe',
    shortDescription:
      'Aplicación local de medicamentos indicada por el especialista como parte del abordaje del dolor.',
    intro:
      'Las infiltraciones consisten en la aplicación local de medicamentos indicada por el especialista, como parte del abordaje del dolor.',
    what: 'Es un procedimiento en el que se administra medicación en una zona específica del cuerpo. La decisión de realizarla depende del diagnóstico y de la evaluación clínica.',
    help: [
      'Puede formar parte de un plan orientado al alivio del dolor localizado.',
      'Se combina habitualmente con otras recomendaciones terapéuticas.',
      'Los objetivos se definen según cada diagnóstico.',
      'Los resultados pueden variar entre pacientes.',
    ],
    how: [
      'Evaluación clínica y revisión de estudios disponibles.',
      'Explicación del procedimiento, cuidados y recomendaciones.',
      'Aplicación en consultorio con técnica estéril.',
      'Indicaciones posteriores y control programado.',
    ],
    indicatedFor: [
      'Pacientes con dolor localizado evaluado previamente.',
      'Casos en los que el especialista considere apropiada esta alternativa.',
      'La indicación dependerá del diagnóstico y antecedentes del paciente.',
    ],
    sidebar: commonSidebar,
    process: commonProcess,
    faqs: [
      {
        question: '¿Cuántas infiltraciones se realizan?',
        answer:
          'La cantidad se define durante la evaluación y depende de la condición y respuesta de cada paciente.',
      },
      {
        question: '¿Necesito preparación previa?',
        answer:
          'Las recomendaciones previas se te indicarán durante la consulta, según tu caso y antecedentes.',
      },
    ],
  },
  {
    slug: 'bloqueos-terapeuticos',
    name: 'Bloqueos terapéuticos',
    icon: 'ShieldCheck',
    shortDescription:
      'Procedimientos dirigidos a zonas específicas, indicados según la evaluación y el diagnóstico.',
    intro:
      'Los bloqueos terapéuticos son procedimientos dirigidos a zonas específicas, indicados según la evaluación clínica y el diagnóstico.',
    what: 'Consisten en la aplicación de medicación en zonas relacionadas con la transmisión del dolor. Su indicación es individual y siempre profesional.',
    help: [
      'Pueden integrarse a un plan de manejo del dolor.',
      'Se orientan a objetivos definidos en la consulta.',
      'Se acompañan de seguimiento clínico.',
      'Los resultados pueden variar entre pacientes.',
    ],
    how: [
      'Evaluación clínica detallada.',
      'Explicación del procedimiento y de sus alcances.',
      'Realización en consultorio bajo protocolos de bioseguridad.',
      'Control posterior para revisar la evolución.',
    ],
    indicatedFor: [
      'Pacientes con dolor persistente evaluado previamente.',
      'Casos en los que el especialista considere apropiada esta alternativa.',
      'La indicación dependerá del diagnóstico y antecedentes del paciente.',
    ],
    sidebar: commonSidebar,
    process: commonProcess,
    faqs: [
      {
        question: '¿Es un procedimiento ambulatorio?',
        answer:
          'Habitualmente se realiza en consultorio. Las indicaciones específicas se explican durante la consulta.',
      },
      {
        question: '¿Sustituye otros tratamientos?',
        answer:
          'No necesariamente. Puede formar parte de un plan más amplio definido por el especialista.',
      },
    ],
  },
  {
    slug: 'medicina-regenerativa',
    name: 'Medicina regenerativa',
    icon: 'Sparkles',
    shortDescription:
      'Procedimientos orientados a apoyar procesos de recuperación de tejidos, según indicación profesional.',
    intro:
      'La medicina regenerativa agrupa procedimientos orientados a apoyar procesos de recuperación de tejidos, siempre según indicación profesional.',
    what: 'Incluye procedimientos que buscan acompañar los procesos naturales de reparación del organismo. Su indicación depende del diagnóstico y de la evaluación individual.',
    help: [
      'Puede considerarse como parte de un plan terapéutico personalizado.',
      'Se define en función de la condición y objetivos del paciente.',
      'Se acompaña de recomendaciones y controles.',
      'Los resultados pueden variar entre pacientes.',
    ],
    how: [
      'Evaluación clínica y revisión de antecedentes.',
      'Explicación del procedimiento y de sus objetivos.',
      'Realización en consultorio con material estéril.',
      'Seguimiento de la evolución.',
    ],
    indicatedFor: [
      'Pacientes con lesiones o molestias evaluadas previamente.',
      'Casos en los que el especialista considere apropiada esta alternativa.',
      'La indicación dependerá del diagnóstico y antecedentes del paciente.',
    ],
    sidebar: commonSidebar,
    process: commonProcess,
    faqs: [
      {
        question: '¿Garantiza la recuperación de la lesión?',
        answer:
          'No se ofrecen garantías. La evolución depende de la condición y respuesta de cada paciente.',
      },
      {
        question: '¿Se combina con terapia física?',
        answer:
          'En algunos casos el especialista puede recomendar acompañar el procedimiento con rehabilitación.',
      },
    ],
  },
  {
    slug: 'terapia-fisica',
    name: 'Terapia física y rehabilitación',
    icon: 'PersonStanding',
    shortDescription:
      'Programas de ejercicios y técnicas orientados a recuperar movilidad y función de forma progresiva.',
    intro:
      'La terapia física y rehabilitación agrupa técnicas y ejercicios orientados a recuperar movilidad y función de manera progresiva.',
    what: 'Es un conjunto de intervenciones terapéuticas orientadas a mejorar la función, la movilidad y la calidad del movimiento, de acuerdo con la evaluación de cada paciente.',
    help: [
      'Puede apoyar la recuperación funcional dentro de un plan integral.',
      'Se adapta a los objetivos y posibilidades de cada persona.',
      'Se acompaña de educación y recomendaciones para el día a día.',
      'Los resultados pueden variar entre pacientes.',
    ],
    how: [
      'Evaluación funcional inicial.',
      'Definición de objetivos terapéuticos alcanzables.',
      'Sesiones progresivas de acuerdo con la tolerancia del paciente.',
      'Revisión periódica de la evolución.',
    ],
    indicatedFor: [
      'Personas con limitación de movilidad evaluada previamente.',
      'Pacientes en recuperación luego de lesiones o procedimientos.',
      'La indicación dependerá del diagnóstico y antecedentes del paciente.',
    ],
    sidebar: commonSidebar,
    process: commonProcess,
    faqs: [
      {
        question: '¿Cuántas sesiones se necesitan?',
        answer:
          'Se define después de la evaluación funcional y puede ajustarse según tu evolución.',
      },
      {
        question: '¿Debo realizar ejercicios en casa?',
        answer:
          'En muchos casos se recomiendan pautas para el hogar, siempre adaptadas a cada paciente.',
      },
    ],
  },
];

export const featuredTreatmentSlugs = [
  'ozonoterapia',
  'infiltraciones',
  'terapia-neural',
  'medicina-regenerativa',
];

export const getTreatment = (slug: string): Treatment | undefined =>
  treatments.find((treatment) => treatment.slug === slug);
