# Auditoría Pedagógica de Lecciones — Fundamentos y Python (Paso 1)

**Usuario de referencia**: persona adulta que nunca ha programado ni tiene formación técnica previa.  
**Alcance auditado**: 15 lecciones actuales (Fundamentos Unidad 1: 5, Fundamentos Unidad 2: 5, Python Unidad 1: 5).  
*(Nota: Python Unidad 2 aún no existe y se creará en el Paso 2.)*

---

## Criterios de la rúbrica (escala 1 a 5)

| Código | Criterio |
|---|---|
| **C1** | Una sola idea por lección |
| **C2** | Gancho cotidiano (1–2 líneas) + analogía antes del código |
| **C3** | Teoría corta (≤ 50 palabras por pantalla, frases claras) |
| **C4** | Cero jerga sin explicar + registro en glosario |
| **C5** | Ejemplos locales y reales (soles, bodega, mototaxi, WhatsApp, pan) |
| **C6** | Código comentado línea por línea antes de pedir escribir |
| **C7** | Progresión completa (8–10 ejercicios, ≥ 3 tipos, 3–5 min) |
| **C8** | Primer ejercicio muy fácil y casi imposible de fallar |
| **C9** | Distractores plausibles (errores reales, sin absurdos ni trampas) |
| **C10** | Feedback específico (explica por qué falló / refuerza al acertar) |
| **C11** | Tres niveles progresivos de pista (sutil → directa → casi respuesta) |
| **C12** | Errores comunes trabajados con `find_bug` |
| **C13** | Cierre con "Lo que aprendiste" + adelanto de la siguiente lección |
| **C14** | Unidad cierra con lección de repaso + mini proyecto con sentido |
| **C15** | Tono cercano, adulto, español neutro, humor ligero sin infantilizar |

---

## Tabla de evaluación (15 lecciones actuales)

| Lección | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 | C9 | C10 | C11 | C12 | C13 | C14 | C15 | Prom. | Problemas concretos |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| `fund-u1-l1` Qué es un algoritmo y tu primer mensaje | 2 | 3 | 4 | 2 | 2 | 1 | 4 | 4 | 3 | 4 | 2 | 4 | 1 | 2 | 4 | **2.8** | Mezcla 2 ideas (algoritmos + `print`). Usa `hardware` y `"Hola, mundo"` sin glosario ni contexto local. Sin ejemplo comentado ni cierre. Máximo 2 pistas. |
| `fund-u1-l2` Variables: cajas con etiqueta | 5 | 3 | 4 | 3 | 2 | 1 | 4 | 4 | 3 | 4 | 1 | 4 | 1 | 2 | 4 | **3.0** | Distractor absurdo ("batería disponible"). Falta gancho cotidiano y ejemplos con soles/bodega. 7 de 8 ejercicios tienen solo 1 pista. Sin ejemplo comentado ni cierre. |
| `fund-u1-l3` Tipos de datos: texto, números y booleanos | 2 | 3 | 4 | 2 | 1 | 1 | 4 | 3 | 3 | 4 | 1 | 4 | 1 | 2 | 4 | **2.6** | Mezcla 3 tipos nuevos (`string`, `int`, `boolean`, más `float` de golpe en ex2 y ex7). Usa `a = 4; b = 6`. Solo 1 pista por ejercicio. Empieza con `match_pairs` en vez de ejercicio ultra fácil. |
| `fund-u1-l4` Hacer cuentas simples (+, -, *, /) | 4 | 3 | 4 | 3 | 2 | 1 | 4 | 3 | 3 | 4 | 1 | 4 | 1 | 2 | 4 | **2.9** | Usa `base x altura` y `a = 8; b = 5` (abstracto). Solo 1 pista en todos los ejercicios. Distractor poco plausible ("teclados sin x"). Sin código comentado ni cierre. |
| `fund-u1-l5` Mini proyecto: Ticket de compra | 4 | 3 | 4 | 3 | 3 | 1 | 4 | 4 | 3 | 4 | 1 | 4 | 1 | 3 | 4 | **3.1** | Buen inicio de ticket, pero sin moneda local (soles/vuelto), sin lección de repaso previa, solo 1 pista en 7/8 ejercicios y sin código comentado ni cierre. |
| `fund-u2-l1` Comparar valores (>, <, ==, !=) | 3 | 3 | 4 | 3 | 2 | 1 | 3 | 3 | 3 | 4 | 1 | 4 | 1 | 2 | 4 | **2.7** | Introduce 5 operadores de golpe (`==`, `!=`, `>`, `>=`, `<`). No tiene ejercicio `type_code`. Solo 1 pista por ejercicio. Empieza con `match_pairs`. Sin cierre ni código comentado. |
| `fund-u2-l2` Tomar decisiones (if / else) | 4 | 3 | 4 | 2 | 2 | 1 | 3 | 3 | 3 | 4 | 1 | 4 | 1 | 2 | 4 | **2.7** | Jerga "sangría" y "bloque" sin glosario. No tiene `type_code`. Solo 1 pista en los 8 ejercicios. Ejemplos genéricos ("Puede votar", "bateria > 20"). Sin cierre. |
| `fund-u2-l3` Elegir entre varias opciones (elif) | 4 | 3 | 4 | 3 | 2 | 1 | 3 | 3 | 3 | 4 | 1 | 4 | 1 | 2 | 4 | **2.8** | Usa `x > 10` y `n > 0` (abstracto). No tiene `type_code`. Solo 1 pista por ejercicio. Sin código comentado ni cierre. |
| `fund-u2-l4` Repetir tareas (bucles for y while) | 2 | 3 | 4 | 2 | 1 | 1 | 3 | 4 | 3 | 4 | 1 | 4 | 1 | 2 | 4 | **2.6** | Mezcla 2 conceptos grandes (`for` y `while`) más "bucle infinito" y "acumulador" sin explicar. Usa `x = 3`, `[1, 2, 3]`, `["A", "B"]`. Sin `type_code`, solo 1 pista. |
| `fund-u2-l5` Mini proyecto: Tu primera receta (Funciones) | 1 | 3 | 4 | 2 | 1 | 1 | 3 | 3 | 3 | 4 | 1 | 4 | 1 | 1 | 4 | **2.4** | Mezcla aprender `def` + parámetros + `return` dentro del mini proyecto final; además el mini proyecto final ni siquiera usa `def` (solo `print(mensaje)`). Usa `n`. Solo 1 pista. |
| `py-u1-l1` Tu primer print() en Python | 5 | 3 | 4 | 2 | 1 | 1 | 2 | 3 | 3 | 4 | 1 | 4 | 1 | 2 | 4 | **2.7** | Solo **4 ejercicios** (mínimo exigido: 8). Sin ejemplos locales (`"Hola Python"`). Jerga "consola" y "sintaxis" sin glosario. Solo 1–2 pistas. Sin ejemplo comentado ni cierre. |
| `py-u1-l2` Variables y mensajes con f-strings | 2 | 3 | 4 | 1 | 1 | 1 | 1 | 2 | 3 | 4 | 1 | 1 | 1 | 2 | 4 | **2.0** | Solo **3 ejercicios**. Mezcla variables + f-strings. Empieza directo con `tap_fill` de sintaxis `f"..."` (difícil para un primer ejercicio). Sin `find_bug`. Jerga "formatted string" sin glosario. Solo 1 pista. |
| `py-u1-l3` Decisiones con if y else | 4 | 3 | 4 | 1 | 1 | 1 | 1 | 2 | 3 | 4 | 1 | 1 | 1 | 2 | 4 | **2.2** | Solo **3 ejercicios**. Sin `find_bug`, sin `predict_output`, sin `type_code`. Empieza preguntando sintaxis (`:`) en lugar de comprensión fácil. Jerga ("bloque indentado", "llaves", "sangría") sin explicar. |
| `py-u1-l4` Listas y bucles for | 1 | 3 | 4 | 2 | 2 | 1 | 1 | 2 | 3 | 4 | 1 | 4 | 1 | 2 | 4 | **2.1** | Solo **3 ejercicios**. Mezcla **listas** y **bucles `for`** en una sola lección. En ex1 mete `if precio < 10:` que no es tema de la lección. Sin `predict_output` ni `type_code`. Solo 1 pista. |
| `py-u1-l5` Mini proyecto: Calculadora de propina | 3 | 2 | 4 | 3 | 2 | 1 | 1 | 3 | 3 | 3 | 1 | 1 | 1 | 2 | 4 | **1.9** | Solo **2 ejercicios**. El subtítulo dice "multiplicación" pero el código solo suma `80 + 12`. Sin `find_bug`, sin contexto local (soles/vuelto), sin código comentado, sin cierre ni repaso previo. |

---

## Fallas transversales detectadas (presentes en las 15 lecciones)

1. **Ausencia de gancho cotidiano y contexto local (C2, C5)**: ninguna lección abre con una escena real de 1–2 líneas (pagar en la bodega, calcular el vuelto en soles, repartir el pasaje de mototaxi, avisar en un grupo de WhatsApp). Abundan ejemplos genéricos (`a = 4`, `x = 3`, `n > 0`, `"Hola, mundo"`).
2. **Falta total de código comentado línea por línea (C6)**: ninguna lección muestra un ejemplo explicado línea por línea antes de pedirle al usuario que complete o escriba código.
3. **Pistas incompletas (C11)**: más del 85 % de los ejercicios tienen solo 1 pista en lugar de los 3 niveles progresivos (*sutil → directa → casi la respuesta*).
4. **Sin cierre ni glosario (C4, C13)**: no existe un bloque "Lo que aprendiste" con adelanto de la siguiente lección, ni un registro estructurado de términos técnicos nuevos (`string`, `booleano`, `sangría`, `sintaxis`, `parámetro`, `bucle`, `f-string`).
5. **Unidad de Python incompleta (C7, C14)**: las 5 lecciones de Python U1 tienen apenas 2 a 4 ejercicios cada una, faltan `find_bug` en 3 de ellas, y Python U2 todavía no existe.

---

## Las 5 peores lecciones y por qué

1. **`py-u1-l5` — Mini proyecto: Calculadora de propina (1.9 / 5)**
   - Tiene solo **2 ejercicios**, contradice su propio subtítulo (anuncia multiplicación y solo suma `80 + 12`), carece de `find_bug`, código comentado, contexto local en soles y cierre de unidad.
2. **`py-u1-l2` — Variables y mensajes con f-strings (2.0 / 5)**
   - Solo **3 ejercicios**, suelta un término intimidante (*"f-string / formatted string"*) sin explicarlo en lenguaje simple, arranca pidiendo sintaxis de golpe (rompe el acierto inicial) y no trabaja errores comunes (`find_bug`).
3. **`py-u1-l4` — Listas y bucles `for` (2.1 / 5)**
   - Enseña **dos conceptos grandes a la vez** (listas con corchetes + bucles `for`), tiene solo **3 ejercicios**, mezcla `if` en el primer ejercicio sin relación y solo ofrece 1 pista.
4. **`py-u1-l3` — Decisiones con `if` y `else` (2.2 / 5)**
   - Solo **3 ejercicios**, arranca con una pregunta técnica sobre dos puntos (`:`) usando palabras como *"bloque indentado"* y *"sangría"* sin glosario, y no tiene ni `find_bug` ni ejercicio de escritura.
5. **`fund-u2-l5` — Mini proyecto: Tu primera receta (Funciones) (2.4 / 5)**
   - Mete un tema completo y complejo (`def`, parámetros, `return`) dentro del mini proyecto de cierre de la unidad, y luego el mini proyecto final ni siquiera usa una función (solo imprime una variable `"Dominé Fundamentos"`).

---

## Plan propuesto para el Paso 2 (tras tu confirmación)

1. Ampliar el esquema Zod (`src/features/exercises/schema.ts`) con: `gancho`, `analogiaAlternativa`, `contextoLocal`, `ejemploComentado`, `erroresComunes`, `terminosGlosario`, `resumen` ("Lo que aprendiste" + `adelantoSiguiente`), y reglas automáticas en `npm run test:content` que fallen si:
   - la teoría supera 60 palabras,
   - falta analogía o analogía alternativa,
   - hay menos de 3 tipos distintos de ejercicio o menos de 8 ejercicios,
   - faltan los 3 niveles de pista o el feedback es genérico,
   - aparece un término técnico sin entrada en el glosario.
2. Reescribir **una unidad a la vez** con confirmación tuya en cada bloque:
   - **Bloque A**: Fundamentos — Unidad 1 (dividiendo conceptos para cumplir "una idea por lección" + repaso + mini proyecto de bodega/vuelto en soles)
   - **Bloque B**: Fundamentos — Unidad 2 (separando `for`, `while`, `def` + repaso + mini proyecto con sentido)
   - **Bloque C**: Python — Unidad 1
   - **Bloque D**: Python — Unidad 2
3. Luego **Paso 3**: prueba de nivel inicial opcional (8–10 preguntas), pantalla de Glosario, botón *"Explícamelo de otra forma"* en la teoría y botón *"Reportar problema"* con exportación JSON.
