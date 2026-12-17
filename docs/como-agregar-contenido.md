# Cómo agregar nuevo contenido (cursos, unidades y lecciones)

El currículo vive 100 % desacoplado de la interfaz de usuario dentro de la carpeta `/content/`. Todo archivo es validado automáticamente por Zod y probado por `npm run test:content`.

## 1. Estructura de carpetas

```text
content/
├── catalog.ts                          # Registro de todos los cursos/rutas
└── <curso>/
    └── unidad-<n>/
        └── lecciones.ts                # Exporta Lesson[] validado con LessonSchema.parse()
```

Para agregar un lenguaje o ruta nueva basta con crear su carpeta en `/content/<curso>/` y registrarlo en `content/catalog.ts`. No hace falta modificar ningún componente de UI.

---

## 2. Reglas pedagógicas obligatorias

1. **Una sola idea por lección**: nunca mezcles dos conceptos nuevos a la vez.
2. **Analogía cotidiana primero**: cada lección define `conceptAnalogy` usando una comparación de la vida diaria antes de mostrar código.
3. **Mínimo 8 ejercicios variados por lección**: progresión natural (*ver → completar → predecir → encontrar el error → escribir*).
4. **Cero jerga sin explicar**: asume que la persona nunca ha programado.
5. **Feedback amable y concreto**: explica *por qué* falló o acertó (ej.: *"Asegúrate de escribir `!=`"*), nunca solo *"Incorrecto"*.
6. **Lenguajes sin runner local** (Java, C#, C++, PHP, Go, Kotlin, Swift, Rust, HTTP): usa solo ejercicios sin ejecución (`tap_fill`, `multiple_choice`, `reorder`, `predict_output`, `find_bug`, `match_pairs`). La interfaz mostrará automáticamente la etiqueta **"Práctica guiada"**.

---

## 3. Generador rápido de esqueleto (`npm run content:new`)

Ejecuta en la terminal:

```bash
npm run content:new -- --course=go --unit=1 --lesson=1 --title="Variables en Go" --language=go
```

Esto crea el archivo `content/go/unidad-1/leccion-1.ts` con una plantilla lista para rellenar y ya conectada a `LessonSchema.parse(...)`.

---

## 4. Ejemplo completo de una lección válida

```ts
import { LessonSchema, type Lesson } from '@/features/exercises/schema';

export const ejemploLeccion: Lesson = LessonSchema.parse({
  id: 'go-u1-l1',
  courseId: 'go',
  unitId: 'go-u1',
  order: 1,
  title: 'Tu primer mensaje en Go',
  subtitle: 'Muestra texto en consola con fmt.Println.',
  conceptAnalogy:
    'Igual que un altavoz en una tienda, `fmt.Println()` anuncia un mensaje para que puedas verlo en pantalla.',
  estimatedMinutes: 4,
  xpReward: 25,
  isMiniProject: false,
  exercises: [
    {
      id: 'go-u1-l1-ex1',
      type: 'tap_fill',
      language: 'go',
      prompt: 'Completa la llamada para imprimir `"Hola Go"`.',
      codeTemplate: 'fmt.___("Hola Go")',
      options: ['Println', 'Print', 'Show', 'Echo'],
      answer: 'Println',
      expectedOutput: 'Hola Go',
      hints: [
        'En Go la función empieza con mayúscula y termina en `ln` (nueva línea).',
        'Asegúrate de elegir `Println`.',
      ],
      feedbackCorrect: 'Exacto. `fmt.Println` imprime el texto y agrega un salto de línea.',
      feedbackWrong: 'Asegúrate de elegir `Println` con `P` mayúscula.',
      xp: 10,
    },
  ],
});
```

---

## 5. Verificación obligatoria antes de publicar

Siempre ejecuta:

```bash
npm run typecheck
npm run test:content
```

`npm run test:content` valida todos los esquemas Zod y ejecuta cada solución de referencia contra su validador y runner real. Si alguna lección tiene un error de sintaxis o una respuesta incoherente, el comando fallará indicando exactamente qué `lessonId/exerciseId` corregir.
