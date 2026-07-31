import { PainCondition } from '../../../shared/domain/models';

export const painConditions: PainCondition[] = [
  {
    title: 'Dolor de espalda',
    description: 'Molestias en la zona lumbar o dorsal que pueden limitar tus actividades diarias.',
    icon: 'Activity',
  },
  {
    title: 'Dolor cervical',
    description: 'Dolor o rigidez en el cuello que puede relacionarse con la postura o el esfuerzo.',
    icon: 'Move3d',
  },
  {
    title: 'Dolor articular',
    description: 'Molestias en rodillas, hombros, caderas u otras articulaciones.',
    icon: 'Bone',
  },
  {
    title: 'Dolor muscular',
    description: 'Tensión o dolor muscular asociado a sobrecarga, esfuerzo o contracturas.',
    icon: 'Dumbbell',
  },
  {
    title: 'Dolor neuropático',
    description: 'Sensaciones de ardor, hormigueo o descargas relacionadas con los nervios.',
    icon: 'Zap',
  },
  {
    title: 'Dolor crónico',
    description: 'Dolor persistente en el tiempo que requiere una evaluación detallada.',
    icon: 'Clock',
  },
  {
    title: 'Lesiones deportivas',
    description: 'Molestias derivadas de la práctica deportiva o de la actividad física.',
    icon: 'Medal',
  },
  {
    title: 'Dolor posterior a una cirugía',
    description: 'Dolor que puede permanecer luego de un procedimiento quirúrgico.',
    icon: 'HeartPulse',
  },
];
