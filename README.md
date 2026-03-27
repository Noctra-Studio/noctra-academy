# Noctra Academy

Noctra Academy es una plataforma privada de aprendizaje enfocada en formar criterio, profundidad técnica y evidencia real de progreso. Está pensada para personas que quieren aprender tecnología con una estructura clara, recursos curados y validación objetiva, en lugar de depender de catálogos infinitos de contenido.

La plataforma combina una landing pública de producto con una experiencia autenticada para alumnos invitados. Su propuesta central es simple: aprender, demostrar dominio y desbloquear el siguiente nivel.

## Alcance de la plataforma

Noctra Academy cubre dos grandes frentes:

- Experiencia pública de presentación de producto, metodología y modelo de acceso.
- Experiencia privada para alumnos invitados con autenticación, dashboard, rutas de aprendizaje, módulos, progreso y onboarding.

Dentro de la plataforma, el alcance funcional incluye:

- Landing bilingüe (`es` y `en`) con narrativa de valor, metodología, rutas y acceso.
- Acceso privado solo por invitación.
- Inicio de sesión para alumnos con credenciales habilitadas.
- Onboarding para orientar al alumno según perfil, objetivos y punto de partida.
- Dashboard con progreso y continuidad de aprendizaje.
- Rutas de aprendizaje por dominio técnico.
- Módulos con recursos curados, práctica y evaluación.
- Persistencia de progreso, XP, checkpoints y avance por sesión.

## Objetivos

Noctra Academy existe para resolver cuatro problemas comunes del aprendizaje técnico:

- Reducir el ruido de contenido y reemplazarlo por curación de alta señal.
- Evitar el consumo pasivo y exigir evidencia real de comprensión.
- Adaptar la experiencia tanto para principiantes como para developers activos.
- Dar continuidad al aprendizaje con progreso guardado y estructura acumulativa.

En términos de producto, sus objetivos son:

- Acelerar el desarrollo de habilidades útiles en IA, cloud, full stack, cybersecurity y áreas relacionadas.
- Convertir el aprendizaje en un sistema medible y desbloqueable.
- Crear una experiencia premium, enfocada y sin fricción innecesaria.
- Mantener una plataforma privada, clara y coherente con un modelo de acceso controlado.

## Metodología

La metodología de Noctra Academy está basada en loops de mastery. No se trata solo de estudiar, sino de validar dominio antes de avanzar.

El flujo base es:

1. Orientación  
   El alumno entra con una ruta y un nivel más claros, en lugar de perderse en contenido irrelevante.

2. Curación de recursos  
   Cada módulo presenta únicamente materiales de alta señal para la habilidad concreta que se quiere desarrollar.

3. Práctica aplicada  
   La comprensión se aterriza con ejercicios, misiones o retos orientados a uso real.

4. Evaluación  
   Cada módulo termina con una validación explícita. La plataforma no asume dominio: lo verifica.

5. Remediación  
   Si hay errores, el alumno recibe señales sobre qué revisar y por qué.

6. Desbloqueo de progreso  
   Al alcanzar el umbral esperado, se habilita el siguiente paso de la ruta.

Este enfoque convierte el aprendizaje en una experiencia acumulativa: cada sesión construye sobre la anterior y el sistema recuerda el estado real del alumno.

## Beneficios

Los beneficios más importantes de la plataforma son:

- Menos ruido, más claridad: el alumno no navega miles de recursos irrelevantes.
- Progreso acumulativo: XP, módulos, checkpoints y avance se guardan por sesión.
- Validación real: no basta con “ver contenido”; hay que demostrar competencia.
- Dos puntos de entrada: foundation track para perfiles no técnicos y acceleration track para developers.
- Mayor enfoque: el acceso por invitación protege la experiencia y evita fricción de registro abierto.
- Mejor continuidad: el alumno puede volver y retomar exactamente donde se quedó.
- Preparación más útil: el sistema mezcla aprendizaje guiado, criterio técnico y evaluación.

## Perfil de usuario

La plataforma está diseñada para dos perfiles principales:

- Personas no técnicas que necesitan una base sólida antes de entrar a especialidades.
- Developers que quieren profundizar en dominios concretos con mayor exigencia y mejor estructura.

## Arquitectura del proyecto

Este repositorio implementa la plataforma con:

- `Next.js 16`
- `React 19`
- `TypeScript`
- `next-intl` para internacionalización
- `Supabase` para autenticación y backend asociado
- `Tailwind CSS v4` para estilos

La aplicación usa App Router y una estructura localizada por idioma bajo `src/app/[locale]`.

## Ejecutar en local

Instala dependencias:

```bash
npm install
```

Inicia el servidor de desarrollo:

```bash
npm run dev
```

Abre la app en:

```text
http://localhost:3000
```

## Scripts disponibles

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Nota de producto

Noctra Academy no busca ser un catálogo masivo de cursos. Su enfoque es más estrecho y más exigente: rutas curadas, evaluación real, progreso persistente y aprendizaje con intención.
