import { PainCondition } from '../../../shared/domain/models';

export const painConditions: PainCondition[] = [
  {
    title: 'Dolor de espalda',
    description: 'Molestias en la zona lumbar o dorsal que pueden limitar tus actividades diarias.',
    icon: 'Activity',
    image: 'assets/dolor-espalda.png',
  },
  {
    title: 'Dolor cervical',
    description: 'Dolor o rigidez en el cuello que puede relacionarse con la postura o el esfuerzo.',
    icon: 'Move3d',
    image: 'assets/dolor-cervical.png',
  },
  {
    title: 'Dolor articular',
    description: 'Molestias en rodillas, hombros, caderas u otras articulaciones.',
    icon: 'Bone',
    image: 'assets/dolor-articular.png',
  },
  {
    title: 'Dolor muscular',
    description: 'Tensión o dolor muscular asociado a sobrecarga, esfuerzo o contracturas.',
    icon: 'Dumbbell',
    image: 'assets/dolor-muscular.png',
  },
  {
    title: 'Dolor neuropático',
    description: 'Sensaciones de ardor, hormigueo o descargas relacionadas con los nervios.',
    icon: 'Zap',
    image: 'assets/dolor-neuropatico.png',
  },
  {
    title: 'Dolor crónico',
    description: 'Dolor persistente en el tiempo que requiere una evaluación detallada.',
    icon: 'Clock',
    image: 'assets/dolor-cronico.png',
  },
  {
    title: 'Lesiones deportivas',
    description: 'Molestias derivadas de la práctica deportiva o de la actividad física.',
    icon: 'Medal',
    image: 'assets/lesion-deportiva.png',
  },
  {
    title: 'Dolor posterior a una cirugía',
    description: 'Dolor que puede permanecer luego de un procedimiento quirúrgico.',
    icon: 'HeartPulse',
    image: 'assets/dolor-post.png',
  },
];
