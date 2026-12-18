# Inventario de Cursos y Plan de Calidad — Serpixes

## 1. Diagnóstico real tras restaurar el contenido desde `git 4acc608`

| Curso | Estado actual | Unidades | Lecciones | Ejercicios | Formato / Validación | Cumple rúbrica completa (15 puntos) |
| --- | --- | --- | --- | --- | --- | --- |
| **Fundamentos de Programación** (`fundamentos`) | `disponible` | 2 | 12 | 96 | Esquema nuevo + `test:content` | **Sí (100 %)** |
| **Python desde Cero** (`python`) | `disponible` | 2 | 12 | 96 | Esquema nuevo + `test:content` | **Sí (100 %)** |
| **Terminal y Git** (`terminal-git`) | `disponible` *(Nuevo)* | 2 | 12 | 96 | Esquema nuevo + `test:content` (guiado) | **Sí (100 %)** |
| **HTML y CSS** (`html-css`) | `en_mejora` *(Beta)* | 1 | 9 | 36 | Migrado desde `4acc608:world3.ts`, pasa Zod y `test:content` | **Parcial** (jugable hoy) |
| **JavaScript Moderno** (`javascript`) | `en_mejora` *(Beta)* | 1 | 8 | 32 | Migrado desde `4acc608:world4.ts`, pasa Zod y `test:content` | **Parcial** (jugable hoy) |
| **Bases de Datos SQL** (`sql`) | `en_mejora` *(Beta)* | 1 | 6 | 24 | Migrado desde `4acc608:world6.ts`, pasa Zod y `test:content` | **Parcial** (jugable hoy) |
| **Resto del catálogo (18 cursos)** | `proximamente` | 0 | 0 | 0 | Solo `config.ts` en franja compacta *"Próximamente"* | Sin lecciones todavía |

**Total listo para estudiar hoy**: **6 cursos · 59 lecciones · 380 ejercicios** (todos pasan Zod y `npm run test:content`).

---

## 2. Plan para llevar los cursos `en_mejora` a `disponible` (Paso 5)

> Nota: **Python** ya cumple al 100 % la rúbrica de 15 puntos (12 lecciones, 96 ejercicios, 2 mini proyectos) y está en estado `disponible`. El orden de prioridad para subir los 3 cursos `en_mejora` a `disponible` es:

### Prioridad 1 — **JavaScript Moderno** (`javascript` · 8 lecciones migradas → expandir a 2 unidades / 12 lecciones)
- **Reglas de la rúbrica que faltan en las 8 lecciones migradas** (`js-u1-l1` a `js-u1-l8`):
  - Campos pedagógicos obligatorios: `gancho`, `analogiaAlternativa`, `contextoLocal`, `ejemploComentado`, `erroresComunes`, `terminosGlosario`, `resumen`.
  - Cantidad de ejercicios: hoy tienen 4 ejercicios por lección (la rúbrica exige 8 a 10 ejercicios con al menos 3 tipos distintos, incluyendo `find_bug` y `type_code` ejecutado en el runner JS).
  - Dividir en 2 unidades (6 + 6 lecciones) con mini proyecto real al final de cada unidad.

### Prioridad 2 — **HTML y CSS** (`html-css` · 9 lecciones migradas → reorganizar en 2 unidades / 12 lecciones)
- **Reglas de la rúbrica que faltan en las 9 lecciones migradas** (`html-u1-l1` a `html-u1-l9`):
  - Campos pedagógicos obligatorios: `gancho`, `analogiaAlternativa`, `contextoLocal`, `ejemploComentado`, `erroresComunes`, `terminosGlosario`, `resumen`.
  - Expandir de 4 a 8–10 ejercicios por lección con ejemplos locales (página de una bodega, menú de panadería) y separar Unidad 1 (HTML estructural) y Unidad 2 (Estilos CSS, Flexbox y Grid) con mini proyecto por unidad.

### Prioridad 3 — **Bases de Datos SQL** (`sql` · 6 lecciones migradas → expandir a 2 unidades / 12 lecciones)
- **Reglas de la rúbrica que faltan en las 6 lecciones migradas** (`sql-u1-l1` a `sql-u1-l6`):
  - Campos pedagógicos obligatorios: `gancho`, `analogiaAlternativa`, `contextoLocal`, `ejemploComentado`, `erroresComunes`, `terminosGlosario`, `resumen`.
  - Expandir de 4 a 8–10 ejercicios por lección con tablas locales (inventario de bodega, pedidos de delivery) y añadir Unidad 2 (`GROUP BY`, `JOIN`, filtros combinados y mini proyecto final).
