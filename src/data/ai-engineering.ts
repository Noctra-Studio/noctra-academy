import { LearningPath } from "./types";

export const aiEngineeringPath: LearningPath = {
  id: 'ai-engineering',
  emoji: '🤖',
  title: 'AI Engineering',
  subtitle: 'Construye el futuro con LLMs y Agentes',
  color: '#8b5cf6',
  description: 'De Prompt Engineering a Agentes autónomos y RAG avanzado.',
  totalWeeks: 10,
  targetAudience: 'Desarrolladores que quieren integrar IA en sus flujos de trabajo.',
  phases: [
    {
      id: 'ai1',
      number: 'AI1',
      title: 'Fundamentos de LLMs',
      subtitle: 'Entendiendo cómo piensan las máquinas',
      weeks: '2',
      accent: '#a78bfa',
      emoji: '🧠',
      tagline: 'No es magia, es probabilidad (y un poco de arte).',
      salary: '1500 - 3000 USD',
      freelance: 'Consultoría de implementación de IA',
      description: 'Tokens, embeddings y los secretos del prompting.',
      paths: ['ai-engineering'],
      difficulty: 'intermediate',
      modules: [
        {
          id: 'ai1-m1',
          title: 'El Cerebro Digital',
          weeks: '1',
          overview: 'Arquitectura básica y cómo interactuar con ella.',
          topics: [
            {
              id: 'ai1-t1',
              title: 'Embeddings y Vectores',
              explanation: 'Cómo la IA entiende el significado de las palabras.',
              analogy: 'Es como darle a cada palabra una dirección en un mapa infinito.',
              difficulty: 'intermediate',
              miniproject: 'Usa una herramienta de visualización de embeddings para ver cómo se agrupan conceptos.',
              resources: [
                { type: 'article', label: 'What are Embeddings?', url: 'https://openai.com/blog', free: true, language: 'en' }
              ]
            }
          ]
        }
      ]
    }
  ]
};
