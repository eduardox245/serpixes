# Inventario actual de cursos — Serpixes

Auditoría de lo que existe hoy en `content/catalog.ts` y `content/` antes de ampliar el catálogo y construir el selector por categorías.

## 1. Cursos actualmente registrados en el catálogo (6)

| Curso | Categoría propuesta | Unidades | Lecciones | Ejercicios | Tipos de ejercicio usados | Cumple rúbrica pedagógica | Qué falta |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Fundamentos de Programación** (`fundamentos`) | Base | 2 (`fund-u1`, `fund-u2`) | 12 (6 + 6) | 96 (48 + 48) | `tap_fill`, `predict_output`, `multiple_choice`, `find_bug`, `reorder`, `match_pairs`, `type_code`, `mini_project` (los 8 tipos; 2 mini proyectos) | **Sí** (pasa `validateLessonPedagogy` y `npm run test:content` al 100 %) | Archivo de configuración propia por curso, carga diferida por curso y logros/ruta dedicada |
| **Python desde Cero** (`python`) | Backend | 2 (`py-u1`, `py-u2`) | 12 (6 + 6) | 96 (48 + 48) | `predict_output`, `multiple_choice`, `tap_fill`, `find_bug`, `reorder`, `type_code`, `match_pairs`, `mini_project` (los 8 tipos; 2 mini proyectos) | **Sí** (pasa `validateLessonPedagogy` y `npm run test:content` al 100 %) | Archivo de configuración propia por curso, carga diferida por curso y prueba de nivel específica de Python |
| **JavaScript Moderno** (`javascript`) | Frontend | 0 | 0 | 0 | Ninguno | **No** (solo metadato en `catalog.ts`, aparece con `available: true` pero sin unidades) | Marcar como *Próximamente* hasta completar sus 2 unidades (12–16 lecciones con runner JS) |
| **HTML y CSS** (`html-css`) | Frontend | 0 | 0 | 0 | Ninguno | **No** (metadato vacío con `available: true`) | Marcar como *Próximamente* hasta completar sus 2 unidades (12–16 lecciones con preview sandbox) |
| **Bases de Datos SQL** (`sql`) | Datos | 0 | 0 | 0 | Ninguno | **No** (metadato vacío con `available: true`) | Marcar como *Próximamente* hasta completar sus 2 unidades (12–16 lecciones con runner sql.js) |
| **APIs REST y HTTP** (`apis-rest`) | Backend | 0 | 0 | 0 | Ninguno | **No** (metadato vacío con `available: true`) | Marcar como *Próximamente* hasta completar sus 2 unidades en práctica guiada |

---

## 2. Cursos propuestos que aún NO existen en el catálogo (18)

| Categoría | Cursos por crear en el catálogo | Estado inicial recomendado | Modo de ejecución |
| --- | --- | --- | --- |
| **Frontend** | TypeScript, React (introducción) | Próximamente → publicar 1 a 1 | TypeScript con runner; React guiado / JS |
| **Backend** | Node.js y Express, Autenticación y seguridad básica | Próximamente → publicar 1 a 1 | Práctica guiada + JS donde aplique |
| **Datos** | Modelado de bases de datos, NoSQL (conceptos y MongoDB) | Próximamente → publicar 1 a 1 | Práctica guiada |
| **IA** | IA para principiantes, Prompts efectivos, Consumir APIs de modelos de IA, Ética y límites de la IA | Próximamente → publicar 1 a 1 | Práctica guiada (y ejemplos reales) |
| **Herramientas** | Terminal y Git, Cómo funciona internet | Próximamente → publicar 1 a 1 | Práctica guiada |
| **Otros lenguajes** | Java, C#, C++, PHP, Go, Kotlin | Próximamente → publicar 1 a 1 | Práctica guiada (sin runner, etiqueta visible) |

---

## 3. Infraestructura existente y brechas para escalar

- **Motor y validación listos**: el esquema Zod (`CourseSchema`), el validador pedagógico (`validateLessonPedagogy` en `npm run test:content`) y los 8 tipos de ejercicio ya funcionan y verifican las 24 lecciones / 192 ejercicios actuales.
- **Brechas a resolver en Pasos 2–3**:
  1. Todos los cursos se cargan de forma síncrona desde `content/catalog.ts` (hay que separar configuración ligera por curso + carga diferida del contenido al abrir cada curso).
  2. Los 4 cursos sin lecciones (`javascript`, `html-css`, `sql`, `apis-rest`) tienen `available: true` en vez de estado `proximamente` con botón local *"Avísame"*.
  3. Falta el selector por categorías (bottom sheet móvil / panel amplio escritorio) que reemplace las pestañas horizontales, las rutas sugeridas y las pruebas de nivel por curso.
