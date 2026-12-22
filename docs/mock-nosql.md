# MockNoSqlRunner — Simulador de colecciones NoSQL offline para Serpixes

El `MockNoSqlRunner` ([src/core/runners/mockNoSql/](../src/core/runners/mockNoSql/)) es un simulador ligero de base de datos documental (estilo MongoDB) que corre 100 % offline dentro de un Web Worker ([workers/mockNoSql.worker.ts](../src/core/runners/mockNoSql/workers/mockNoSql.worker.ts)) con colecciones en memoria reiniciables.

Incluye una **demo visual interactiva** ([NoSqlPlayground.tsx](../src/features/exercises/components/NoSqlPlayground.tsx)) accesible en **Práctica → Sandbox → NoSQL (Mock)**, con visor en vivo de las colecciones `productos` y `pedidos`.

> **Importante:** este motor es un **simulador educativo offline**. Un servidor MongoDB real cuenta con muchas más funciones (agregaciones, índices, transacciones, réplicas y persistencia en disco).

---

## 1. Colecciones iniciales ("Bodega y Delivery")

Al iniciar (o al pulsar *"Reiniciar colecciones"*), la base en memoria contiene:
- **`db.productos`** (5 documentos con `_id: 1..5`): `nombre`, `categoria`, `precio`, `stock` y `etiquetas` (arreglo de textos).
- **`db.pedidos`** (3 documentos con `_id: 101..103`): `cliente`, `distrito`, `estado`, `total` e `items` (documentos anidados).
- También se puede insertar en cualquier colección nueva (`db.clientes.insertOne(...)`) y se crea automáticamente en memoria.

---

## 2. Métodos y operadores soportados

| Categoría | Elementos soportados | Ejemplo |
| :--- | :--- | :--- |
| **Inserción** | `insertOne(doc)`, `insertMany([doc1, doc2])` | `db.productos.insertOne({ nombre: "Miel", precio: 18 })` |
| **Consulta** | `find(filtro, proyeccion)` | `db.productos.find({ categoria: "bebidas" }, { nombre: 1, precio: 1, _id: 0 })` |
| **Conteo** | `countDocuments(filtro)` | `db.pedidos.countDocuments({ distrito: "Miraflores" })` |
| **Modificadores de cursor** | `.sort({ campo: 1 \| -1 })`, `.limit(n)` | `db.productos.find({}).sort({ precio: -1 }).limit(2)` |
| **Filtros** | Igualdad exacta, coincidencia en arreglos (`{ etiquetas: "fresco" }`), notación con punto (`"cliente.ciudad"`), `$gt`, `$lt`, `$gte`, `$lte`, `$in`, `$ne` | `db.productos.find({ precio: { $gt: 6 }, categoria: { $in: ["bebidas", "lacteos"] } })` |
| **Actualización** | `updateOne(filtro, { $set: ..., $inc: ... })` | `db.productos.updateOne({ nombre: "Pan francés" }, { $set: { precio: 0.5 }, $inc: { stock: -5 } })` |
| **Eliminación** | `deleteOne(filtro)` | `db.productos.deleteOne({ _id: 2 })` |

---

## 3. Mensajes de error en español (con alternativa concreta)

- **Consulta vacía o sin `db.`:** *"Toda consulta en este simulador empieza por `db.` seguido de la colección, por ejemplo: `db.productos.find({})`."*
- **Método no incluido (ej. `findOne()`, `aggregate()`, `updateMany()`, `deleteMany()`):** indica qué usar en su lugar (por ejemplo: *"Este simulador no incluye `findOne()`; usa `find({ ... }).limit(1)` para obtener un solo documento."*).
- **Operador no incluido (ej. `$regex`, `$or`, `$push`, `$unset`):** avisa sin culpar al alumno e indica la alternativa exacta (por ejemplo: *"Este simulador no incluye `$regex`; usa un filtro de igualdad exacta como `{ nombre: 'Pan francés' }`."*).
- **Error de escritura (llaves/comillas/paréntesis):** *"Error de escritura en la consulta. Revisa que todas las llaves `{ }`, corchetes `[ ]`, paréntesis `( )` y comillas estén bien cerrados."*

---

## 4. Límites: qué NO simula `MockNoSqlRunner`

- Pipelines de agregación (`aggregate`, `$match`, `$group`, `$lookup`).
- Operadores lógicos compuestos (`$or`, `$and`), expresiones regulares (`$regex`) ni operadores de arreglos (`$push`, `$pull`, `$elemMatch`).
- `updateMany`, `deleteMany`, `replaceOne` ni `upsert`.
- Índices reales, planes de ejecución (`explain`), esquema/validadores del servidor, transacciones ACID, réplicas ni `ObjectId` binario.
- Persistencia en disco: al cerrar la app o pulsar *"Reiniciar colecciones"*, los datos vuelven al estado inicial.
