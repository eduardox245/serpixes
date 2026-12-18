# Guía de Explicaciones Claras — Serpixes

**Persona de referencia**: un adulto de 55 años que nunca ha programado y usa WhatsApp y un poco de Excel. Si no entiende una pantalla en la primera lectura, la pantalla está mal escrita.

---

## 1. Las 9 reglas obligatorias de cada explicación

1. **Orden fijo de cada concepto**:
   - **a) Problema de la vida diaria** (*"En tu bodega necesitas anotar S/ 50 para no olvidarlo."*).
   - **b) Para qué sirve** (*"Esto sirve para guardar un dato y usarlo después."*).
   - **c) Analogía cotidiana** (una sola, clara y concreta).
   - **d) Mismo caso en código**, mínimo y traducido línea por línea (*Mira cómo se traduce* + *Cámara lenta*).
   - **e) Ojo: dónde deja de parecerse** (el límite exacto de la analogía) + error típico de principiantes explicado con la misma analogía.
   - **f) Resumen en una frase** y adelanto del siguiente paso.
2. **Una sola analogía por concepto** y la misma durante toda la unidad. Nunca mezclar tres metáforas en una pantalla. Retomar la analogía en las pistas y en los mensajes de error.
3. **Siempre aclarar "dónde deja de parecerse"** cuando exista riesgo de malentender (por ejemplo: una caja física guarda varias cosas; una variable guarda UNA sola y reemplaza la anterior).
4. **Lenguaje claro y corto**:
   - Promedio de **máximo 14 palabras por frase**; **ninguna frase de más de 20 palabras**.
   - Voz activa y directa (*"Tú guardas el número en la caja"*).
   - **Prohibidas** las muletillas condescendientes: *"como vimos"*, *"obviamente"*, *"simplemente"*, *"trivial"*, *"fácilmente"*.
   - **Máximo un término nuevo por pantalla**, explicado ahí mismo y guardado en `terminosGlosario`.
5. **Siempre el PARA QUÉ antes del cómo**: empieza la idea con *"Esto sirve para…"* antes de mostrar sintaxis.
6. **Datos cotidianos y números fáciles**: S/ 50, S/ 32, 3 panes, precios de bodega, pasaje de mototaxi, siempre con el resultado visible.
7. **De lo guiado a lo libre**: ejemplo resuelto completo → verificación de comprensión (*"¿qué pasará?"*) → completar → ordenar → encontrar el error → escribir.
8. **Errores explicados con la analogía**: nunca solo *"Incorrecto"*, sino *"Te dio error porque la caja no existe: todavía no pusiste esa etiqueta"*.
9. **Analogías prohibidas**: relojes mecánicos, máquinas abstractas, "ladrillos", metáforas de física o matemática avanzada.

---

## 2. Banco oficial de analogías (con su "dónde deja de parecerse")

| Concepto | Analogía cotidiana | Dónde deja de parecerse (Ojo) |
| --- | --- | --- |
| **Programa / Algoritmo** | Receta de cocina con pasos numerados en orden | La computadora obedece literal: no improvisa si falta un paso |
| **Variable y asignación (`=`)** | Caja con una etiqueta afuera y un dato adentro | Una caja real guarda varias cosas; una variable guarda **una sola** y al guardar otra la anterior se pierde |
| **Tipos de datos** | Recipientes distintos (billetera para dinero, libreta para texto) | En código el texto siempre lleva comillas (`"50"` es texto, `50` es número) |
| **Operadores y comparación** | Botones de una calculadora; comparar es preguntar *"¿es mayor?"* y recibir sí o no (`True`/`False`) | El signo `=` guarda un valor; para comparar si dos valores son iguales se usa doble `==` |
| **Condicional (`if`/`else`)** | Semáforo o *"si llueve llevo paraguas; si no, voy sin él"* | Solo se ejecuta **un camino** por vez, nunca los dos al mismo tiempo |
| **Bucle (`for`/`while`)** | Lavar platos mientras queden en la pila, o dar vueltas contadas en una pista | Si la condición nunca deja de cumplirse, el bucle no termina nunca |
| **Lista e índices** | Lista de compras numerada; los pisos de un edificio donde la planta baja es el `0` | Siempre empieza a contar en `0`, no en `1` |
| **Diccionario / Objeto** | Agenda de contactos (`nombre → teléfono`) | No se busca por número de fila, sino por el nombre exacto de la clave |
| **Función (`def`, `return`)** | Receta reutilizable: ingredientes (parámetros), pasos y plato final (`return`) | `print` solo anuncia el plato en voz alta; `return` entrega el plato para poder usarlo después |
| **Variable local** | Lo que preparas dentro de la cocina se queda en la cocina | Fuera de la función esa caja no existe y no se puede leer |
| **Error y depuración** | GPS que dice *"no entiendo esa dirección"*; depurar es buscar de dónde viene la gotera | Un error no rompe la computadora: solo te indica en qué línea detenerte a revisar |
| **HTML / CSS / JS** | Casa: HTML es la estructura, CSS es la pintura y decoración, JS es la electricidad (interruptores) | En una página web puedes cambiar la pintura (CSS) sin tocar las paredes (HTML) |
| **Base de datos / SQL** | Archivero ordenado donde cada tabla es una hoja de Excel y el DNI es la clave primaria | Una consulta `SELECT` solo lee y muestra copias; no borra el archivero |
| **API / HTTP / JSON** | Mesero (API) que lleva tu pedido en un idioma común (HTTP) anotado en una comanda ordenada (JSON) | El mesero nunca te deja entrar directo a la cocina (servidor): todo pasa por pedidos claros |
| **Terminal y Git** | Conversar por escrito con la computadora; Git es un álbum de versiones sin tener `final_final2.docx` | Guardar un archivo en tu editor no crea una foto en Git hasta hacer `add` y `commit` |
| **IA y Prompts** | Ayudante que aprendió a predecir leyendo millones de ejemplos; el prompt son instrucciones claras | No razona como una persona y puede equivocarse con seguridad: siempre hay que verificar |
