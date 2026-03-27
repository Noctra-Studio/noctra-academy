import { LearningPath, Topic } from "./types"

export interface VocabWord {
  word: string
  pronunciation: string
  definition: string
  definitionEn: string
  exampleSentence: string
  category: 'verb' | 'noun' | 'adjective' | 'phrase' | 'acronym'
}

export interface FillInBlank {
  sentence: string
  answer: string
  options: string[]
  hint?: string
}

export interface EnglishTopic extends Topic {
  vocabulary?: VocabWord[]
  exampleCode?: string
  fillInBlanks?: FillInBlank[]
  commonMistakes?: {
    wrong: string
    correct: string
    explanation: string
  }[]
}

export const englishDevPath: LearningPath = {
  id: 'english-dev',
  emoji: '🇬🇧',
  title: 'English for Developers',
  subtitle: 'Desbloquea oportunidades globales',
  color: '#4ade80',
  description: 'El inglés técnico que necesitas para trabajar en las mejores empresas del mundo.',
  totalWeeks: 12,
  targetAudience: 'Desarrolladores que quieren dar el salto al mercado internacional.',
  phases: [
    {
      id: 'eng1',
      number: 'ENG1',
      title: 'Git & Repo Basics',
      subtitle: 'Fundamentals of Version Control',
      weeks: '2',
      accent: '#4ade80',
      emoji: '📚',
      tagline: 'Your code is in English, your communication should be too.',
      salary: 'Sube tu valor un 50% - 100%',
      freelance: 'Trabajos para empresas en USA/Europa',
      description: 'The foundation for any engineering team.',
      paths: ['english-dev'],
      difficulty: 'beginner',
      modules: [
        {
          id: 'eng1-m1',
          title: 'Version Control Verbs',
          weeks: '1',
          overview: 'Master basic Git terminology safely.',
          topics: [
            {
              id: 'eng1-t1',
              title: 'Essential Git Verbs',
              explanation: 'Before writing any documentation, you must understand the exact verbs natively used by teams to describe repo states.',
              analogy: 'Think of vocabulary as variables. Using the wrong one causes a compilation error in the listeners mind.',
              difficulty: 'beginner',
              miniproject: 'Say out loud the description of 3 commits using these verbs.',
              resources: [
                { type: 'video', label: 'Tech Pronunciation Guide', url: 'https://youtube.com', free: true, language: 'en' }
              ],
              vocabulary: [
                { word: 'deploy', pronunciation: 'di-PLOI', definition: 'Lanzar código a un entorno', definitionEn: 'To move code to a server or environment', exampleSentence: 'We need to deploy this hotfix to production immediately.', category: 'verb' },
                { word: 'repository', pronunciation: 'ri-PO-zi-to-ri', definition: 'Lugar donde se almacena el código', definitionEn: 'A central location in which data is stored and managed', exampleSentence: 'Clone the repository before starting your work.', category: 'noun' },
                { word: 'branch', pronunciation: 'branch', definition: 'Rama de desarrollo', definitionEn: 'An independent line of development', exampleSentence: 'Create a new branch for the feature.', category: 'noun' },
                { word: 'merge', pronunciation: 'merj', definition: 'Unir cambios', definitionEn: 'To combine two branches into one', exampleSentence: 'I will merge your changes into the main branch.', category: 'verb' },
                { word: 'commit', pronunciation: 'ko-MIT', definition: 'Guardar cambios locales', definitionEn: 'To save changes to the local repository', exampleSentence: 'Always write clear commit messages.', category: 'verb' }
              ],
              exampleCode: `// Example of how we talk about git in comments
function processPayment() {
  // TODO: we need to merge the new Stripe SDK
  // Make sure you commit these changes before the rebase
  console.log("Processing...");
}`,
              fillInBlanks: [
                { sentence: 'Before we can release, we must _____ the code to production.', answer: 'deploy', options: ['delete', 'remove', 'extract'], hint: 'Move to a server' },
                { sentence: 'Please create a new _____ before making changes.', answer: 'branch', options: ['tree', 'leaf', 'stick'], hint: 'A separate line of work' },
                { sentence: 'We will _____ your pull request once CI passes.', answer: 'merge', options: ['push', 'stash', 'fetch'], hint: 'Combine changes' }
              ],
              commonMistakes: [
                { wrong: 'I make a branch', correct: 'I create a branch / I cut a branch', explanation: 'En inglés rara vez "hacemos" (make) elementos de software. Los creamos o generamos.' },
                { wrong: 'I have a doubt', correct: 'I have a question', explanation: 'En inglés "doubt" implica sospecha o desconfianza. Para preguntas normales se usa "question".' }
              ]
            } as EnglishTopic,
            {
               id: 'eng1-t2',
               title: 'Code Health Vocabulary',
               explanation: 'Communicating bugs, fixes, and dependencies correctly.',
               analogy: 'Diagnosing a patient requires exact medical terms; diagnosing bad code requires exact technical terms.',
               difficulty: 'beginner',
               miniproject: 'Write a small bug report for a side project you have built.',
               resources: [],
               vocabulary: [
                 { word: 'bug', pronunciation: 'bag', definition: 'Error en el sistema', definitionEn: 'A flaw or error in a computer program', exampleSentence: 'There is a severe bug in the checkout process.', category: 'noun' },
                 { word: 'debug', pronunciation: 'di-BAG', definition: 'Proceso de arreglar errores', definitionEn: 'To identify and remove errors', exampleSentence: 'I spent four hours debugging that memory leak.', category: 'verb' },
                 { word: 'refactor', pronunciation: 'ri-FAK-tor', definition: 'Mejorar código sin cambiar qué hace', definitionEn: 'Restructuring code without changing its external behavior', exampleSentence: 'We need to refactor this component before it grows any larger.', category: 'verb' },
                 { word: 'dependency', pronunciation: 'di-PEN-den-si', definition: 'Paquete o librería necesaria', definitionEn: 'A broad software component relied upon by another component', exampleSentence: 'Update the package.json dependency to fix the vulnerability.', category: 'noun' },
                 { word: 'pull request', pronunciation: 'pul ri-KWEST', definition: 'Petición para unir código', definitionEn: 'A request to merge code into a repository branch', exampleSentence: 'Can you review my pull request by noon?', category: 'phrase' }
               ],
               fillInBlanks: [
                 { sentence: 'I need time to _____ this legacy code, it is very messy.', answer: 'refactor', options: ['destroy', 'delete', 'commit'] },
                 { sentence: 'We found a critical _____ in production today.', answer: 'bug', options: ['ant', 'spider', 'fly'] },
                 { sentence: 'This library has a _____ on React 18.', answer: 'dependency', options: ['friendship', 'relation', 'connection'] }
               ]
            } as EnglishTopic
          ]
        }
      ]
    },
    {
      id: 'eng2',
      number: 'ENG2',
      title: 'Advanced Programming Concepts',
      subtitle: 'Habla sobre arquitectura',
      weeks: '2',
      accent: '#facc15',
      emoji: '🧠',
      tagline: 'Expressing complex state properly makes you a senior developer.',
      salary: '', freelance: '',
      description: 'Action verbs for code implementation.',
      paths: ['english-dev'],
      difficulty: 'intermediate',
      modules: [
        {
          id: 'eng2-m1',
          title: 'Classes and Functions',
          weeks: '2',
          overview: 'How to explain how code works.',
          topics: [
            {
              id: 'eng2-t1',
              title: 'Lifecycle & State Verbs',
              explanation: 'How to describe when things happen in code.',
              analogy: 'A lifecycle is a story. You need verbs like instantiate, mutate, and destroy.',
              difficulty: 'intermediate',
              miniproject: 'Describe the React useEffect lifecycle in 3 simple sentences.',
              resources: [],
              vocabulary: [
                { word: 'instantiate', pronunciation: 'in-STAN-shi-eit', definition: 'Crear una instancia', definitionEn: 'To create an instance of an object', exampleSentence: 'We instantiate the service on application startup.', category: 'verb' },
                { word: 'deprecated', pronunciation: 'DE-pri-kei-tid', definition: 'Obsoleto', definitionEn: 'Features that should be avoided because they are being superseded', exampleSentence: 'This API endpoint is deprecated and will be removed in v3.', category: 'adjective' },
                { word: 'override', pronunciation: 'o-ver-RAID', definition: 'Sobrescribir comportamiento', definitionEn: 'To replace the behavior of an inherited method', exampleSentence: 'We need to override the default styles.', category: 'verb' },
                { word: 'implementation', pronunciation: 'im-pli-men-TEI-shon', definition: 'Código de implementación', definitionEn: 'The process of putting a decision or plan into effect', exampleSentence: 'The interface is ready, but the implementation is missing.', category: 'noun' },
                { word: 'iterate', pronunciation: 'I-te-reit', definition: 'Recorrer una lista / repetir', definitionEn: 'To perform repeatedly', exampleSentence: 'We iterate over the array of objects.', category: 'verb' }
              ],
              exampleCode: `class BaseService {
  // This method is deprecated, please use handleData instead
  processData() { }

  handleData() {
    // Subclasses should override this
  }
}

const service = new BaseService(); // We instantiate it here`,
              fillInBlanks: [
                { sentence: 'Do not use this function anymore, it is ________.', answer: 'deprecated', options: ['old', 'broken', 'expired'] },
                { sentence: 'We need to ________ the list of users and print their names.', answer: 'iterate', options: ['walk', 'spin', 'read'] },
                { sentence: 'We must ________ the default behavior in the child class.', answer: 'override', options: ['ignore', 'skip', 'delete'] }
              ],
              commonMistakes: [
                { wrong: 'It throws me an error', correct: 'It throws an error', explanation: 'Normalmente decimos "it throws an error" o "I get an error".' },
                { wrong: 'I have 25 years', correct: 'I am 25 years old', explanation: 'En inglés la edad se "es" (verbo to be), no se "tiene".' }
              ]
            } as EnglishTopic,
            {
              id: 'eng2-t2',
              title: 'Async and Data Handling',
              explanation: 'Fetching and manipulating data asynchronously.',
              analogy: 'Like ordering food: you ask for it (fetch) and wait (async) to parse the dish.',
              difficulty: 'intermediate',
              miniproject: 'Write out the steps your code takes to fetch an API.',
              resources: [],
              vocabulary: [
                { word: 'parse', pronunciation: 'pars', definition: 'Analizar string a objeto', definitionEn: 'To analyze a string into logical syntactic components', exampleSentence: 'Always parse the JSON response before using it.', category: 'verb' },
                { word: 'render', pronunciation: 'REN-der', definition: 'Pintar en pantalla', definitionEn: 'To generate or output a graphic or representation', exampleSentence: 'We only render this component if the user is logged in.', category: 'verb' },
                { word: 'fetch', pronunciation: 'fech', definition: 'Traer datos', definitionEn: 'To go for and then bring back', exampleSentence: 'The app needs to fetch data from the server.', category: 'verb' },
                { word: 'async', pronunciation: 'EI-sink', definition: 'Asíncrono', definitionEn: 'Not occurring at the same time', exampleSentence: 'Remember to use the async keyword before the function.', category: 'adjective' },
                { word: 'callback', pronunciation: 'KOL-bak', definition: 'Función de retorno', definitionEn: 'A function passed as an argument to another function', exampleSentence: 'Pass this callback to execute when it finishes.', category: 'noun' }
              ],
              fillInBlanks: [
                { sentence: 'Do not forget to _____ the JSON response.', answer: 'parse', options: ['read', 'translate', 'understand'] },
                { sentence: 'The component will _____ after the state changes.', answer: 'render', options: ['paint', 'draw', 'show'] },
                { sentence: 'We use await inside an _____ function.', answer: 'async', options: ['wait', 'fast', 'slow'] }
              ]
            } as EnglishTopic
          ]
        }
      ]
    },
    {
      id: 'eng3',
      number: 'ENG3',
      title: 'Pull Requests & Code Review',
      subtitle: 'Comunícate por escrito',
      weeks: '2',
      accent: '#60a5fa',
      emoji: '👀',
      tagline: 'Code reviews are 80% communication and 20% syntax.',
      salary: '', freelance: '',
      description: 'Terminología común en GitHub y convenciones escritas.',
      paths: ['english-dev'],
      difficulty: 'intermediate',
      modules: [
        {
          id: 'eng3-m1',
          title: 'Review Acronyms & Habits',
          weeks: '2',
          overview: 'Speak the native language of PRs.',
          topics: [
            {
              id: 'eng3-t1',
              title: 'Acronyms',
              explanation: 'Los acrónimos más usados en el desarrollo asíncrono.',
              analogy: 'Son como los atajos de teclado, pero para el idioma escrito.',
              difficulty: 'intermediate',
              miniproject: 'Use LGTM and WIP in a fake PR interaction.',
              resources: [],
              vocabulary: [
                { word: 'LGTM', pronunciation: 'el-yi-ti-em', definition: 'Looks Good To Me', definitionEn: 'Looks Good To Me (Approval)', exampleSentence: 'Code is clean. LGTM!', category: 'acronym' },
                { word: 'WIP', pronunciation: 'wip', definition: 'Work In Progress', definitionEn: 'Work In Progress (Not ready)', exampleSentence: 'WIP: Implementing new login screen.', category: 'acronym' },
                { word: 'RFC', pronunciation: 'ar-ef-si', definition: 'Request For Comments', definitionEn: 'A document requesting feedback', exampleSentence: 'I created an RFC for the new database schema.', category: 'acronym' },
                { word: 'ASAP', pronunciation: 'ei-sap', definition: 'Tan pronto como sea posible', definitionEn: 'As Soon As Possible', exampleSentence: 'Please review this hotfix ASAP.', category: 'acronym' },
                { word: 'TBD', pronunciation: 'ti-bi-di', definition: 'Por determinar', definitionEn: 'To Be Determined', exampleSentence: 'Release date is TBD.', category: 'acronym' }
              ],
              fillInBlanks: [
                { sentence: 'The PR is great. _____!', answer: 'LGTM', options: ['WIP', 'RFC', 'TBD'] },
                { sentence: 'I am still coding this. It is a _____ PR.', answer: 'WIP', options: ['LGTM', 'RFC', 'ASAP'] },
                { sentence: 'We need feedback on this design, please read the _____.', answer: 'RFC', options: ['WIP', 'LGTM', 'ASAP'] }
              ],
              commonMistakes: [
                { wrong: 'I have a doubt', correct: 'I have a question', explanation: 'Doubt es dudar de si algo es cierto. Question es para pedir información.' }
              ]
            } as EnglishTopic,
            {
              id: 'eng3-t2',
              title: 'PR Titles & Descriptions',
              explanation: 'Escribir PRs claros evita que los rechacen.',
              analogy: 'A PR description is the pitch for your code to be accepted.',
              difficulty: 'intermediate',
              miniproject: 'Write a PR title using conventional commits.',
              resources: [],
              vocabulary: [
                { word: 'Fixes', pronunciation: 'FIX-es', definition: 'Arregla (en un commit)', definitionEn: 'Resolves an issue', exampleSentence: 'This PR fixes the navigation bug on mobile.', category: 'verb' },
                { word: 'Closes', pronunciation: 'KLOU-zes', definition: 'Cierra un ticket', definitionEn: 'Automatically closes an issue when merged', exampleSentence: 'Closes #123.', category: 'verb' },
                { word: 'feat:', pronunciation: 'fi:t', definition: 'Nueva feature (Convencional)', definitionEn: 'A new feature', exampleSentence: 'feat: add user authentication.', category: 'phrase' },
                { word: 'chore:', pronunciation: 'chor', definition: 'Tarea de mantenimiento', definitionEn: 'A maintenance task that does not alter src', exampleSentence: 'chore: update dependencies.', category: 'phrase' },
                { word: 'review', pronunciation: 'ri-VIU', definition: 'Revisar código', definitionEn: 'To examine code carefully', exampleSentence: 'Could you review this PR for me?', category: 'verb' }
              ],
              exampleCode: `feat: implement user login
              
Description
This PR fixes the missing auth flow.
Closes #402.

Please review the security middleware.`,
              fillInBlanks: [
                { sentence: 'This branch _____ the problem with the date picker.', answer: 'fixes', options: ['breaks', 'makes', 'builds'] },
                { sentence: 'Merging this _____ ticket number #42.', answer: 'Closes', options: ['Opens', 'Reads', 'Writes'] },
                { sentence: 'Can someone please _____ my code?', answer: 'review', options: ['look', 'see', 'watch'] }
              ]
            } as EnglishTopic
          ]
        }
      ]
    },
    {
       id: 'eng4',
       number: 'ENG4',
       title: 'Daily Stand-up Survival',
       subtitle: 'Sobrevive a la daily',
       weeks: '2',
       accent: '#a78bfa',
       emoji: '⏱',
       tagline: 'Short, precise, and professional updates.',
       salary: '', freelance: '',
       description: 'Hablando de progreso y bloqueos.',
       paths: ['english-dev'],
       difficulty: 'intermediate',
       modules: [
         {
           id: 'eng4-m1',
           title: 'Updates & Blockers',
           weeks: '2',
           overview: 'How to communicate status.',
           topics: [
             {
                id: 'eng4-t1',
                title: 'Talking about Progress',
                explanation: 'Using the present continuous securely.',
                analogy: 'Updates are a brief status slice, not the whole application state.',
                difficulty: 'intermediate',
                miniproject: 'Write out your daily update.',
                resources: [],
                vocabulary: [
                  { word: "I'm working on", pronunciation: 'aim WOR-king on', definition: 'Estoy trabajando en...', definitionEn: 'Currently doing', exampleSentence: "I'm working on the new dashboard.", category: 'phrase' },
                  { word: "I'm blocked by", pronunciation: 'aim BLOKT bai', definition: 'Me bloquea...', definitionEn: 'Cannot proceed because of', exampleSentence: "I'm blocked by the backend API returning 500.", category: 'phrase' },
                  { word: "I need clarification on", pronunciation: 'ai ni:d kla-ri-fi-KEI-shon on', definition: 'Necesito aclarar...', definitionEn: 'I need more details about', exampleSentence: "I need clarification on the design specs.", category: 'phrase' },
                  { word: "The issue is", pronunciation: 'di I-shu is', definition: 'El problema/ticket es...', definitionEn: 'The problem is', exampleSentence: "The issue is that the token expires too fast.", category: 'phrase' },
                  { word: "Could you review", pronunciation: 'kud yu ri-VIU', definition: 'Podrías revisar...', definitionEn: 'Can you please check', exampleSentence: "Could you review my merge request?", category: 'phrase' }
                ],
                fillInBlanks: [
                  { sentence: "_____ the database migration scripts.", answer: "I'm working on", options: ["I make", "I do", "I'm working in"] },
                  { sentence: "____ my PR when you have time?", answer: "Could you review", options: ["Can you view", "Could you look", "Will you see"] },
                  { sentence: "I can't continue, _____ the design team.", answer: "I'm blocked by", options: ["I stop by", "I wait to", "I'm waiting of"] }
                ],
                commonMistakes: [
                  { wrong: 'I am working in a feature', correct: 'I am working on a feature', explanation: 'Se trabaja "on" algo específico como un task o project.' }
                ]
             } as EnglishTopic,
             {
                id: 'eng4-t2',
                title: 'Technical Discussions',
                explanation: 'Defending your technical decisions politely.',
                analogy: 'Debate logic, never the person.',
                difficulty: 'advanced',
                miniproject: 'Politely reject a bad idea someone proposes.',
                resources: [],
                vocabulary: [
                  { word: 'approach', pronunciation: 'a-PROUCH', definition: 'Enfoque / Manera de hacerlo', definitionEn: 'A way of dealing with something', exampleSentence: 'That is an interesting approach to the problem.', category: 'noun' },
                  { word: 'workaround', pronunciation: 'WORK-a-raund', definition: 'Solución temporal', definitionEn: 'A temporary fix', exampleSentence: 'This is just a workaround until we fix the core issue.', category: 'noun' },
                  { word: 'bottleneck', pronunciation: 'BO-tel-nek', definition: 'Cuello de botella', definitionEn: 'A point of congestion', exampleSentence: 'The database is the main bottleneck right now.', category: 'noun' },
                  { word: 'trade-off', pronunciation: 'treid-OF', definition: 'Compromiso / Sacrificio', definitionEn: 'A compromise', exampleSentence: 'There is a trade-off between performance and memory.', category: 'noun' },
                  { word: 'bandwidth', pronunciation: 'BAND-with', definition: 'Tiempo/Capacidad (humana)', definitionEn: 'Mental capacity or time available', exampleSentence: 'I don\'t have the bandwidth to take on another ticket.', category: 'noun' }
                ],
                fillInBlanks: [
                  { sentence: 'We implemented a quick _____ to stop the crashing.', answer: 'workaround', options: ['fix up', 'tape', 'bandage'] },
                  { sentence: 'Before we pick an architecture, let us discuss the _____.', answer: 'trade-off', options: ['bad parts', 'exchanges', 'switches'] },
                  { sentence: 'I cannot help you today, I have no _____ right now.', answer: 'bandwidth', options: ['brain', 'frequency', 'power'] }
                ]
             } as EnglishTopic
           ]
         }
       ]
    },
    {
       id: 'eng5',
       number: 'ENG5',
       title: 'Open Source Communication',
       subtitle: 'Participa globalmente',
       weeks: '2',
       accent: '#fb923c',
       emoji: '🌍',
       tagline: 'The open source world speaks English.',
       salary: '', freelance: '',
       description: 'Aprende a reportar y colaborar en Open Source.',
       paths: ['english-dev'],
       difficulty: 'advanced',
       modules: [
         {
           id: 'eng5-m1',
           title: 'Issues and Forks',
           weeks: '2',
           overview: 'How to properly write bug issues and work on forks.',
           topics: [
             {
                id: 'eng5-t1',
                title: 'Writing an Issue',
                explanation: 'An issue without clear reproduction steps is useless.',
                analogy: 'It is like calling a mechanic and saying "The car sounds weird".',
                difficulty: 'advanced',
                miniproject: 'Draft a GitHub Issue.',
                resources: [],
                vocabulary: [
                  { word: 'reproduction steps', pronunciation: 'ri-pro-DUK-shon steps', definition: 'Pasos para reproducir', definitionEn: 'Steps required to recreate a bug', exampleSentence: 'Please provide clear reproduction steps.', category: 'phrase' },
                  { word: 'expected behavior', pronunciation: 'ik-SPEK-ted bi-HEI-vior', definition: 'Comportamiento esperado', definitionEn: 'What the app should do', exampleSentence: 'The expected behavior is that it shows an alert.', category: 'phrase' },
                  { word: 'actual behavior', pronunciation: 'AK-chual bi-HEI-vior', definition: 'Comportamiento real/actual', definitionEn: 'What the app actually does', exampleSentence: 'The actual behavior is that it crashes silently.', category: 'phrase' },
                  { word: 'environment', pronunciation: 'in-VAI-ron-ment', definition: 'Entorno', definitionEn: 'The surroundings or conditions', exampleSentence: 'What operating system and environment are you using?', category: 'noun' },
                  { word: 'isolated', pronunciation: 'AI-so-lei-ted', definition: 'Aislado', definitionEn: 'Separated from others', exampleSentence: 'I isolated the bug to the login component.', category: 'adjective' }
                ],
                fillInBlanks: [
                  { sentence: 'Without clear _____, we cannot fix the bug.', answer: 'reproduction steps', options: ['walks', 'ideas', 'actions'] },
                  { sentence: 'The _____ is that it should return true.', answer: 'expected behavior', options: ['hope', 'wish', 'dream'] },
                  { sentence: 'I tested it on an _____ environment.', answer: 'isolated', options: ['alone', 'single', 'only'] }
                ],
                commonMistakes: [
                  { wrong: 'The error give me', correct: 'The error throws / I get an error', explanation: 'Los errores no "dan", se arrojan (throw) o se obtienen (get).' }
                ]
             } as EnglishTopic,
             {
                id: 'eng5-t2',
                title: 'Forking & Collaborating',
                explanation: 'Collaborating formally via forks from external packages.',
                analogy: 'A fork is renting a car. You change the radio station and return it via PR.',
                difficulty: 'advanced',
                miniproject: 'Fork a repository and explain why.',
                resources: [],
                vocabulary: [
                  { word: 'fork', pronunciation: 'fork', definition: 'Bifurcar un repo', definitionEn: 'Create a personal copy of another user\'s repository', exampleSentence: 'I will fork the repo to submit a fix.', category: 'verb' },
                  { word: 'upstream', pronunciation: 'up-STRI:M', definition: 'El repositorio original', definitionEn: 'The original repository you forked from', exampleSentence: 'We need to pull changes from upstream.', category: 'noun' },
                  { word: 'downstream', pronunciation: 'daun-STRI:M', definition: 'Repositorio derivado (tu fork)', definitionEn: 'A repository that cloned from yours or upstream', exampleSentence: 'Our downstream changes broke the layout.', category: 'noun' },
                  { word: 'contribute', pronunciation: 'kon-TRI-biut', definition: 'Contribuir', definitionEn: 'To give or supply in common with others', exampleSentence: 'I want to contribute to this open source project.', category: 'verb' },
                  { word: 'maintainer', pronunciation: 'mein-TEI-ner', definition: 'Mantenedor del código', definitionEn: 'A person responsible for maintaining a project', exampleSentence: 'The maintainer approved the changes.', category: 'noun' }
                ],
                fillInBlanks: [
                  { sentence: 'You should _____ the repository to your own account first.', answer: 'fork', options: ['spoon', 'knife', 'plate'] },
                  { sentence: 'Make sure your branch is synced with the _____ repo.', answer: 'upstream', options: ['top stream', 'upper', 'high'] },
                  { sentence: 'Only the project _____ can merge this.', answer: 'maintainer', options: ['boss', 'owner', 'ceo'] }
                ]
             } as EnglishTopic
           ]
         }
       ]
    }
  ]
};
