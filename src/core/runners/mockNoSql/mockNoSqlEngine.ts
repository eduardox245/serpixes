import type { NoSqlDocument, NoSqlQueryResult } from './mockNoSqlTypes';

const SUPPORTED_FILTER_OPS = new Set(['$gt', '$lt', '$gte', '$lte', '$in', '$ne']);
const SUPPORTED_UPDATE_OPS = new Set(['$set', '$inc']);

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function createInitialCollections(): Record<string, NoSqlDocument[]> {
  return {
    productos: [
      {
        _id: 1,
        nombre: 'Pan francés',
        categoria: 'panaderia',
        precio: 0.4,
        stock: 50,
        etiquetas: ['diario', 'horno'],
      },
      {
        _id: 2,
        nombre: 'Leche evaporada',
        categoria: 'lacteos',
        precio: 5.5,
        stock: 24,
        etiquetas: ['desayuno'],
      },
      {
        _id: 3,
        nombre: 'Café pasado',
        categoria: 'bebidas',
        precio: 8.0,
        stock: 15,
        etiquetas: ['caliente', 'desayuno'],
      },
      {
        _id: 4,
        nombre: 'Jugo de papaya',
        categoria: 'bebidas',
        precio: 6.5,
        stock: 12,
        etiquetas: ['fresco', 'fruta'],
      },
      {
        _id: 5,
        nombre: 'Queso andino',
        categoria: 'lacteos',
        precio: 14.0,
        stock: 8,
        etiquetas: ['sierra', 'fresco'],
      },
    ],
    pedidos: [
      {
        _id: 101,
        cliente: 'Rosa',
        distrito: 'Miraflores',
        estado: 'entregado',
        total: 13.5,
        items: [
          { nombre: 'Café pasado', cantidad: 1 },
          { nombre: 'Leche evaporada', cantidad: 1 },
        ],
      },
      {
        _id: 102,
        cliente: 'Luis',
        distrito: 'Surco',
        estado: 'pendiente',
        total: 14.0,
        items: [{ nombre: 'Queso andino', cantidad: 1 }],
      },
      {
        _id: 103,
        cliente: 'Camila',
        distrito: 'Miraflores',
        estado: 'en_camino',
        total: 6.5,
        items: [{ nombre: 'Jugo de papaya', cantidad: 1 }],
      },
    ],
  };
}

function getNestedValue(doc: NoSqlDocument, keyPath: string): unknown {
  const parts = keyPath.split('.');
  let current: unknown = doc;
  for (const part of parts) {
    if (current === null || current === undefined || typeof current !== 'object') {
      return undefined;
    }
    current = (current as Record<string, unknown>)[part];
  }
  return current;
}

function setNestedValue(doc: NoSqlDocument, keyPath: string, value: unknown): void {
  const parts = keyPath.split('.');
  let current: Record<string, unknown> = doc;
  for (let i = 0; i < parts.length - 1; i++) {
    const part = parts[i];
    if (
      typeof current[part] !== 'object' ||
      current[part] === null ||
      Array.isArray(current[part])
    ) {
      current[part] = {};
    }
    current = current[part] as Record<string, unknown>;
  }
  current[parts[parts.length - 1]] = value;
}

function describeUnsupportedFilterOp(op: string): string {
  if (op === '$regex') {
    return "Este simulador no incluye $regex; usa un filtro de igualdad exacta como { nombre: 'Pan francés' }.";
  }
  if (op === '$or' || op === '$and' || op === '$nor') {
    return `Este simulador no incluye ${op}; combina condiciones en el mismo objeto como { categoria: 'bebidas', precio: { $lt: 10 } } o usa $in para varios valores.`;
  }
  if (op === '$exists') {
    return "Este simulador no incluye $exists; usa una igualdad exacta o $ne: null, por ejemplo: { categoria: { $ne: null } }.";
  }
  if (op === '$elemMatch' || op === '$all' || op === '$size') {
    return `Este simulador no incluye ${op}; para buscar dentro de un arreglo usa igualdad directa como { etiquetas: 'fresco' } o $in.`;
  }
  return `Este simulador no incluye ${op}; usa igualdad exacta o los operadores disponibles: $gt, $lt, $gte, $lte, $in, $ne.`;
}

function describeUnsupportedUpdateOp(op: string): string {
  if (op === '$push' || op === '$addToSet' || op === '$pull') {
    return `Este simulador no incluye ${op}; usa $set para reemplazar el campo completo, por ejemplo: { $set: { etiquetas: ['fresco', 'oferta'] } }.`;
  }
  if (op === '$unset') {
    return 'Este simulador no incluye $unset; usa $set para asignar null o un nuevo valor, por ejemplo: { $set: { nota: null } }.';
  }
  if (op === '$mul') {
    return 'Este simulador no incluye $mul; usa $inc para sumar o restar un número, por ejemplo: { $inc: { stock: -1 } }.';
  }
  return `Este simulador no incluye ${op}; usa $set para cambiar un valor o $inc para sumar o restar números.`;
}

function describeUnsupportedMethod(methodName: string): string {
  if (methodName === 'findOne') {
    return 'Este simulador no incluye findOne(); usa find({ ... }).limit(1) para obtener un solo documento.';
  }
  if (methodName === 'updateMany' || methodName === 'replaceOne') {
    return `Este simulador no incluye ${methodName}(); usa updateOne(filtro, { $set: { ... } }) para actualizar un documento específico.`;
  }
  if (methodName === 'deleteMany') {
    return 'Este simulador no incluye deleteMany(); usa deleteOne(filtro) para borrar un documento específico.';
  }
  if (methodName === 'aggregate') {
    return 'Este simulador no incluye aggregate(); usa find(filtro, proyeccion).sort(...).limit(...) o countDocuments(filtro).';
  }
  if (methodName === 'createIndex' || methodName === 'drop') {
    return `Este simulador no incluye ${methodName}(); practica consultas con find, insertOne, updateOne, deleteOne o countDocuments.`;
  }
  return `Este simulador no incluye ${methodName}(); usa insertOne, insertMany, find, updateOne, deleteOne o countDocuments.`;
}

function matchesFilter(doc: NoSqlDocument, filter?: NoSqlDocument): boolean {
  if (!filter || Object.keys(filter).length === 0) return true;

  for (const [field, expected] of Object.entries(filter)) {
    if (field.startsWith('$')) {
      throw new Error(describeUnsupportedFilterOp(field));
    }

    const actual = getNestedValue(doc, field);

    if (
      expected !== null &&
      typeof expected === 'object' &&
      !Array.isArray(expected)
    ) {
      const ops = Object.entries(expected as Record<string, unknown>);
      const hasDollar = ops.some(([k]) => k.startsWith('$'));
      if (hasDollar) {
        for (const [op, opVal] of ops) {
          if (!SUPPORTED_FILTER_OPS.has(op)) {
            throw new Error(describeUnsupportedFilterOp(op));
          }
          if (op === '$gt') {
            if (typeof actual !== 'number' || typeof opVal !== 'number' || !(actual > opVal)) {
              return false;
            }
          } else if (op === '$lt') {
            if (typeof actual !== 'number' || typeof opVal !== 'number' || !(actual < opVal)) {
              return false;
            }
          } else if (op === '$gte') {
            if (typeof actual !== 'number' || typeof opVal !== 'number' || !(actual >= opVal)) {
              return false;
            }
          } else if (op === '$lte') {
            if (typeof actual !== 'number' || typeof opVal !== 'number' || !(actual <= opVal)) {
              return false;
            }
          } else if (op === '$ne') {
            if (actual === opVal) return false;
          } else if (op === '$in') {
            if (!Array.isArray(opVal)) {
              throw new Error(
                `El operador "$in" necesita un arreglo entre corchetes, por ejemplo: { categoria: { $in: ["bebidas", "lacteos"] } }.`
              );
            }
            if (Array.isArray(actual)) {
              if (!actual.some((item) => opVal.includes(item))) return false;
            } else if (!opVal.includes(actual)) {
              return false;
            }
          }
        }
        continue;
      }
    }

    // Direct equality (also matches array membership like MongoDB: { etiquetas: "fresco" })
    if (Array.isArray(actual) && !Array.isArray(expected)) {
      if (!actual.includes(expected)) return false;
    } else if (JSON.stringify(actual) !== JSON.stringify(expected)) {
      return false;
    }
  }

  return true;
}

function applyProjection(
  doc: NoSqlDocument,
  projection?: Record<string, number>
): NoSqlDocument {
  if (!projection || Object.keys(projection).length === 0) {
    return clone(doc);
  }

  const keys = Object.keys(projection);
  const nonIdKeys = keys.filter((k) => k !== '_id');
  const isInclusion = nonIdKeys.some((k) => projection[k] === 1);

  if (isInclusion) {
    const out: NoSqlDocument = {};
    if (projection._id !== 0 && '_id' in doc) {
      out._id = clone(doc._id);
    }
    for (const k of nonIdKeys) {
      if (projection[k] === 1 && k in doc) {
        out[k] = clone(doc[k]);
      }
    }
    return out;
  }

  // Exclusion projection (e.g. { _id: 0, etiquetas: 0 })
  const out = clone(doc);
  for (const k of keys) {
    if (projection[k] === 0) {
      delete out[k];
    }
  }
  return out;
}

export class MockNoSqlCursor {
  private docs: NoSqlDocument[];
  private projection?: Record<string, number>;
  private sortSpec?: Record<string, number>;
  private limitCount?: number;

  constructor(docs: NoSqlDocument[], projection?: Record<string, number>) {
    this.docs = docs;
    this.projection = projection;
  }

  sort(spec: Record<string, number>): this {
    if (!spec || typeof spec !== 'object' || Array.isArray(spec)) {
      throw new Error(
        'sort() necesita un objeto indicando 1 (ascendente) o -1 (descendente), por ejemplo: .sort({ precio: -1 }).'
      );
    }
    this.sortSpec = spec;
    return this;
  }

  limit(n: number): this {
    if (typeof n !== 'number' || !Number.isInteger(n) || n < 0) {
      throw new Error(
        'limit() necesita un número entero mayor o igual a 0, por ejemplo: .limit(2).'
      );
    }
    this.limitCount = n;
    return this;
  }

  toArray(): NoSqlDocument[] {
    let list = [...this.docs];
    if (this.sortSpec) {
      const entries = Object.entries(this.sortSpec);
      list.sort((a, b) => {
        for (const [field, dir] of entries) {
          const av = getNestedValue(a, field);
          const bv = getNestedValue(b, field);
          if (av === bv) continue;
          const factor = dir < 0 ? -1 : 1;
          if (typeof av === 'number' && typeof bv === 'number') {
            return (av - bv) * factor;
          }
          return String(av ?? '').localeCompare(String(bv ?? '')) * factor;
        }
        return 0;
      });
    }
    if (this.limitCount !== undefined) {
      list = list.slice(0, this.limitCount);
    }
    return list.map((d) => applyProjection(d, this.projection));
  }
}

class MockNoSqlCollection {
  constructor(
    private readonly name: string,
    private readonly engine: MockNoSqlEngine
  ) {}

  private getDocs(): NoSqlDocument[] {
    return this.engine.getOrCreateCollection(this.name);
  }

  insertOne(doc: NoSqlDocument): { acknowledged: true; insertedId: number } {
    if (!doc || typeof doc !== 'object' || Array.isArray(doc)) {
      throw new Error(
        'insertOne() necesita un documento entre llaves, por ejemplo: db.productos.insertOne({ nombre: "Miel", precio: 18 }).'
      );
    }
    const docs = this.getDocs();
    const copy = clone(doc);
    if (copy._id === undefined) {
      copy._id = this.engine.allocateId();
    }
    docs.push(copy);
    return { acknowledged: true, insertedId: copy._id as number };
  }

  insertMany(items: NoSqlDocument[]): { acknowledged: true; insertedCount: number; insertedIds: unknown[] } {
    if (!Array.isArray(items) || items.length === 0) {
      throw new Error(
        'insertMany() necesita un arreglo con al menos un documento: db.productos.insertMany([{ nombre: "Té", precio: 4 }]).'
      );
    }
    const docs = this.getDocs();
    const ids: unknown[] = [];
    for (const item of items) {
      if (!item || typeof item !== 'object' || Array.isArray(item)) {
        throw new Error('Cada elemento dentro de insertMany([...]) debe ser un documento entre llaves { ... }.');
      }
      const copy = clone(item);
      if (copy._id === undefined) {
        copy._id = this.engine.allocateId();
      }
      docs.push(copy);
      ids.push(copy._id);
    }
    return { acknowledged: true, insertedCount: ids.length, insertedIds: ids };
  }

  find(filter?: NoSqlDocument, projection?: Record<string, number>): MockNoSqlCursor {
    if (filter !== undefined && (typeof filter !== 'object' || filter === null || Array.isArray(filter))) {
      throw new Error(
        'El filtro de find() debe ser un objeto entre llaves, por ejemplo: db.productos.find({ categoria: "bebidas" }).'
      );
    }
    const matched = this.getDocs().filter((d) => matchesFilter(d, filter));
    return new MockNoSqlCursor(matched, projection);
  }

  countDocuments(filter?: NoSqlDocument): number {
    if (filter !== undefined && (typeof filter !== 'object' || filter === null || Array.isArray(filter))) {
      throw new Error('El filtro de countDocuments() debe ser un objeto entre llaves { ... }.');
    }
    return this.getDocs().filter((d) => matchesFilter(d, filter)).length;
  }

  updateOne(
    filter: NoSqlDocument,
    update: Record<string, Record<string, unknown>>
  ): { acknowledged: true; matchedCount: number; modifiedCount: number } {
    if (!filter || typeof filter !== 'object' || Array.isArray(filter)) {
      throw new Error(
        'updateOne() necesita primero un filtro entre llaves, por ejemplo: db.productos.updateOne({ nombre: "Pan francés" }, { $set: { precio: 0.5 } }).'
      );
    }
    if (!update || typeof update !== 'object' || Array.isArray(update)) {
      throw new Error(
        'El segundo argumento de updateOne() debe usar $set o $inc, por ejemplo: { $set: { precio: 0.5 } }.'
      );
    }

    const opEntries = Object.entries(update);
    if (opEntries.length === 0 || !opEntries.every(([op]) => op.startsWith('$'))) {
      throw new Error(
        'En updateOne() debes indicar qué operador usar: $set (cambiar valor) o $inc (sumar/restar), por ejemplo: { $set: { precio: 6 } }.'
      );
    }
    for (const [op] of opEntries) {
      if (!SUPPORTED_UPDATE_OPS.has(op)) {
        throw new Error(describeUnsupportedUpdateOp(op));
      }
    }

    const docs = this.getDocs();
    const target = docs.find((d) => matchesFilter(d, filter));
    if (!target) {
      return { acknowledged: true, matchedCount: 0, modifiedCount: 0 };
    }

    for (const [op, fields] of opEntries) {
      if (!fields || typeof fields !== 'object' || Array.isArray(fields)) {
        throw new Error(`El operador "${op}" necesita un objeto de campos, por ejemplo: { ${op}: { precio: 6 } }.`);
      }
      if (op === '$set') {
        for (const [k, v] of Object.entries(fields)) {
          setNestedValue(target, k, clone(v));
        }
      } else if (op === '$inc') {
        for (const [k, delta] of Object.entries(fields)) {
          if (typeof delta !== 'number' || Number.isNaN(delta)) {
            throw new Error(`$inc exige un número para "${k}", por ejemplo: { $inc: { stock: -1 } }.`);
          }
          const prev = getNestedValue(target, k);
          const base = typeof prev === 'number' ? prev : 0;
          setNestedValue(target, k, Number((base + delta).toFixed(4)));
        }
      }
    }

    return { acknowledged: true, matchedCount: 1, modifiedCount: 1 };
  }

  deleteOne(filter: NoSqlDocument): { acknowledged: true; deletedCount: number } {
    if (!filter || typeof filter !== 'object' || Array.isArray(filter)) {
      throw new Error(
        'deleteOne() necesita un filtro entre llaves, por ejemplo: db.productos.deleteOne({ _id: 2 }).'
      );
    }
    const docs = this.getDocs();
    const idx = docs.findIndex((d) => matchesFilter(d, filter));
    if (idx === -1) {
      return { acknowledged: true, deletedCount: 0 };
    }
    docs.splice(idx, 1);
    return { acknowledged: true, deletedCount: 1 };
  }
}

/**
 * Pure offline in-memory NoSQL collection simulator.
 * Supports: insertOne, insertMany, find (+ projection, .sort, .limit),
 * updateOne ($set, $inc), deleteOne, countDocuments, and filters ($gt, $lt, $in, $gte, $lte, $ne).
 */
export class MockNoSqlEngine {
  private collections: Record<string, NoSqlDocument[]> = createInitialCollections();
  private nextId = 200;

  reset(): void {
    this.collections = createInitialCollections();
    this.nextId = 200;
  }

  allocateId(): number {
    return this.nextId++;
  }

  getOrCreateCollection(name: string): NoSqlDocument[] {
    if (!this.collections[name]) {
      this.collections[name] = [];
    }
    return this.collections[name];
  }

  getSnapshot(): Record<string, NoSqlDocument[]> {
    return clone(this.collections);
  }

  private createDbProxy(): Record<string, unknown> {
    const engine = this;
    return new Proxy(
      {},
      {
        get(_target, prop) {
          if (typeof prop !== 'string') return undefined;
          const col = new MockNoSqlCollection(prop, engine);
          return new Proxy(col, {
            get(target, methodName) {
              if (methodName in target) {
                const val = target[methodName as keyof MockNoSqlCollection];
                return typeof val === 'function' ? val.bind(target) : val;
              }
              if (typeof methodName === 'string') {
                return () => {
                  throw new Error(describeUnsupportedMethod(methodName));
                };
              }
              return undefined;
            },
          });
        },
      }
    );
  }

  execute(query: string): NoSqlQueryResult {
    const started = performance.now();
    const trimmed = (query ?? '').trim().replace(/;+\s*$/, '');

    if (!trimmed) {
      return {
        ok: false,
        data: null,
        rawJson: '',
        durationMs: 1,
        friendlyMessage: 'Escribe una consulta NoSQL antes de ejecutar.',
        friendlyError:
          'El editor está vacío. Prueba con: db.productos.find({ categoria: "bebidas" })',
        collectionsSnapshot: this.getSnapshot(),
      };
    }

    if (!trimmed.startsWith('db.')) {
      return {
        ok: false,
        data: null,
        rawJson: '',
        durationMs: 1,
        friendlyMessage: 'La consulta debe empezar con "db.<colección>.".',
        friendlyError:
          'Toda consulta en este simulador empieza por `db.` seguido de la colección, por ejemplo: `db.productos.find({})`.',
        collectionsSnapshot: this.getSnapshot(),
      };
    }

    try {
      const db = this.createDbProxy();
      const fn = new Function(
        'db',
        'fetch',
        'XMLHttpRequest',
        'WebSocket',
        'window',
        'document',
        'self',
        'globalThis',
        `"use strict"; return (${trimmed});`
      );
      const rawResult = fn(
        db,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined
      );

      const data =
        rawResult instanceof MockNoSqlCursor ? rawResult.toArray() : rawResult;

      let friendlyMessage = 'Consulta ejecutada con éxito.';
      if (Array.isArray(data)) {
        friendlyMessage = `Se encontraron ${data.length} documento(s).`;
      } else if (typeof data === 'number') {
        friendlyMessage = `Conteo exacto: ${data} documento(s).`;
      } else if (data && typeof data === 'object') {
        const obj = data as Record<string, unknown>;
        if ('insertedId' in obj) {
          friendlyMessage = `Documento insertado con _id ${String(obj.insertedId)}.`;
        } else if ('insertedCount' in obj) {
          friendlyMessage = `Se insertaron ${String(obj.insertedCount)} documento(s).`;
        } else if ('modifiedCount' in obj) {
          friendlyMessage =
            obj.matchedCount === 0
              ? 'Ningún documento coincidió con el filtro (0 actualizados).'
              : `Documento actualizado (${String(obj.modifiedCount)} modificado).`;
        } else if ('deletedCount' in obj) {
          friendlyMessage =
            obj.deletedCount === 0
              ? 'Ningún documento coincidió con el filtro (0 eliminados).'
              : `Documento eliminado (${String(obj.deletedCount)} borrado).`;
        }
      }

      return {
        ok: true,
        data,
        rawJson: JSON.stringify(data, null, 2),
        durationMs: Math.max(1, Math.round(performance.now() - started)),
        friendlyMessage,
        collectionsSnapshot: this.getSnapshot(),
      };
    } catch (err) {
      const raw = err instanceof Error ? err.message : String(err);
      let friendlyError = raw;
      if (err instanceof SyntaxError) {
        friendlyError =
          'Error de escritura en la consulta. Revisa que todas las llaves { }, corchetes [ ], paréntesis ( ) y comillas estén bien cerrados.';
      }
      return {
        ok: false,
        data: null,
        rawJson: '',
        durationMs: Math.max(1, Math.round(performance.now() - started)),
        friendlyMessage: 'No se pudo ejecutar la consulta NoSQL.',
        friendlyError,
        collectionsSnapshot: this.getSnapshot(),
      };
    }
  }
}
