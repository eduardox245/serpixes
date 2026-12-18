# Inventario de Cursos y Estado de Calidad — Serpixes

## 1. Estado actual del catálogo (todos los cursos jugables en claridad 5/5)

| Curso | Estado actual | Unidades | Lecciones | Ejercicios | Validación automática | Claridad (1–5) |
| --- | --- | --- | --- | --- | --- | --- |
| **Fundamentos de Programación** (`fundamentos`) | `disponible` | 2 | 12 | 96 | Zod + `validateLessonClarity` + `test:content` | **5 / 5** |
| **Python desde Cero** (`python`) | `disponible` | 2 | 12 | 96 | Zod + `validateLessonClarity` + runner Pyodide | **5 / 5** |
| **JavaScript Moderno** (`javascript`) | `disponible` | 2 | 8 | 64 | Zod + `validateLessonClarity` + runner JS real | **5 / 5** |
| **HTML y CSS** (`html-css`) | `disponible` | 2 | 8 | 64 | Zod + `validateLessonClarity` + runner DOM real | **5 / 5** |
| **Bases de Datos SQL** (`sql`) | `disponible` | 2 | 8 | 64 | Zod + `validateLessonClarity` + runner `sql.js` | **5 / 5** |
| **Terminal y Git** (`terminal-git`) | `disponible` | 2 | 12 | 96 | Zod + `validateLessonClarity` (práctica guiada) | **5 / 5** |
| **Resto del catálogo (18 cursos)** | `proximamente` | 0 | 0 | 0 | Solo `config.ts` en franja compacta *"Próximamente"* | Sin lecciones todavía |

**Total listo para estudiar hoy**: **6 cursos `disponible` · 12 unidades · 60 lecciones · 480 ejercicios**.
- **0 cursos en estado Beta (`en_mejora`)**: JavaScript Moderno, HTML y CSS y Bases de Datos SQL fueron reescritos en 2 unidades cada uno y promovidos a `disponible`.
- **100 % de las 60 lecciones** pasan `validateLessonClarity` (promedio ≤ 14 palabras por frase, 0 frases > 20 palabras, sin muletillas, con `gancho`, `paraQue`, `conceptAnalogy`, `dondeDejaDeParecerse`, `analogiaAlternativa`, `ejemploComentado`, `camaraLenta`, `erroresComunes`, `terminosGlosario`, `resumen` y ≥ 8 ejercicios de ≥ 3 tipos).

---

## 2. Próximos cursos nuevos en el catálogo (`proximamente`)

Orden sugerido para crear cursos nuevos cuando se decida ampliar el catálogo:
1. **TypeScript** (`typescript`)
2. **Node.js y Express** (`node-express`)
3. **Modelado de bases de datos** (`modelado-datos`)
4. **IA para principiantes** (`ia-principiantes`)
5. **Prompts efectivos** (`prompts-efectivos`)
6. **NoSQL** (`nosql`)
7. **React (introducción)** (`react-intro`)
8. **Otros lenguajes (práctica guiada)**: Java, C#, C++, PHP, Go, Kotlin.
