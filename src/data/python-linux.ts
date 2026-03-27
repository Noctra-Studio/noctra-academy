import { LearningPath } from "./types";

export const pythonLinuxPath: LearningPath = {
  id: 'python-linux',
  emoji: '🐍',
  title: 'Python & Linux Masters',
  subtitle: 'Domina el sistema operativo y el lenguaje del backend',
  color: '#3776ab',
  description: 'Aprende a moverte en la terminal como un pro y a automatizar todo con Python.',
  totalWeeks: 12,
  targetAudience: 'Aquellos que quieren profundizar en sistemas y automatización.',
  phases: [
    {
      id: 'py1',
      number: 'L1',
      title: 'Linux sin miedo',
      subtitle: 'La terminal es tu mejor amiga',
      weeks: '3',
      accent: '#f7df1e',
      emoji: '🐧',
      tagline: 'Deja el mouse, usa el teclado.',
      salary: '800 - 1500 USD',
      freelance: 'Soporte técnico y despliegues básicos',
      description: 'Navegación, permisos, procesos y SSH.',
      paths: ['python-linux'],
      difficulty: 'beginner',
      modules: [
        {
          id: 'py1-m1',
          title: 'Sobreviviendo en la Terminal',
          weeks: '1',
          overview: 'Comandos básicos y estructura de archivos.',
          topics: [
            {
              id: 'py1-t1',
              title: 'Navegación: ls, cd, pwd, mkdir',
              explanation: 'Moviéndote por el sistema de archivos.',
              analogy: 'Es como explorar los cuartos de una casa usando solo la voz.',
              difficulty: 'beginner',
              miniproject: 'Crea una estructura de carpetas para un proyecto real desde la terminal.',
              resources: [
                { type: 'video', label: 'Linux for Beginners', url: 'https://youtube.com', free: true, language: 'en' }
              ]
            }
          ]
        }
      ]
    }
  ]
};
