import { beforeEach, describe, expect, it } from 'vitest';
import { MockNoSqlRunner } from './mockNoSqlRunner';

describe('MockNoSqlRunner (offline NoSQL collection simulator)', () => {
  let runner: MockNoSqlRunner;

  beforeEach(async () => {
    runner = new MockNoSqlRunner();
    await runner.reset();
  });

  it('supports find with $gt, $lt, $in, projections, sort, limit, and countDocuments', async () => {
    const gtRes = await runner.execute(
      'db.productos.find({ precio: { $gt: 6 } }, { nombre: 1, precio: 1, _id: 0 }).sort({ precio: -1 }).limit(2)'
    );
    expect(gtRes.ok).toBe(true);
    expect(gtRes.data).toEqual([
      { nombre: 'Queso andino', precio: 14 },
      { nombre: 'Café pasado', precio: 8 },
    ]);

    const ltRes = await runner.execute('db.productos.find({ precio: { $lt: 6 } })');
    expect(ltRes.ok).toBe(true);
    expect((ltRes.data as unknown[]).length).toBe(2);

    const inRes = await runner.execute(
      'db.productos.countDocuments({ categoria: { $in: ["bebidas", "lacteos"] } })'
    );
    expect(inRes.ok).toBe(true);
    expect(inRes.data).toBe(4);
  });

  it('supports insertOne, insertMany, updateOne ($set & $inc), deleteOne, and reset()', async () => {
    const ins1 = await runner.execute(
      'db.productos.insertOne({ nombre: "Miel de abeja", categoria: "dulces", precio: 18, stock: 5 })'
    );
    expect(ins1.ok).toBe(true);
    expect((ins1.data as { insertedId: number }).insertedId).toBe(200);

    const insMany = await runner.execute(
      'db.productos.insertMany([{ nombre: "Té", precio: 4 }, { nombre: "Sal", precio: 2 }])'
    );
    expect(insMany.ok).toBe(true);
    expect((insMany.data as { insertedCount: number }).insertedCount).toBe(2);

    const upd = await runner.execute(
      'db.productos.updateOne({ nombre: "Miel de abeja" }, { $set: { precio: 20 }, $inc: { stock: -2 } })'
    );
    expect(upd.ok).toBe(true);
    expect((upd.data as { modifiedCount: number }).modifiedCount).toBe(1);

    const checkUpd = await runner.execute(
      'db.productos.find({ nombre: "Miel de abeja" }, { precio: 1, stock: 1, _id: 0 })'
    );
    expect(checkUpd.data).toEqual([{ precio: 20, stock: 3 }]);

    const del = await runner.execute('db.productos.deleteOne({ nombre: "Miel de abeja" })');
    expect(del.ok).toBe(true);
    expect((del.data as { deletedCount: number }).deletedCount).toBe(1);

    await runner.reset();
    const afterReset = await runner.execute('db.productos.countDocuments({})');
    expect(afterReset.data).toBe(5);
  });

  it('returns clear Spanish error messages telling what to use instead for unsupported methods, operators, and bad syntax', async () => {
    const badStart = await runner.execute('SELECT * FROM productos');
    expect(badStart.ok).toBe(false);
    expect(badStart.friendlyError).toContain('db.');

    const badMethod = await runner.execute('db.productos.borrar({ _id: 1 })');
    expect(badMethod.ok).toBe(false);
    expect(badMethod.friendlyError).toContain('no incluye borrar()');
    expect(badMethod.friendlyError).toContain('usa insertOne');

    const badRegex = await runner.execute('db.productos.find({ nombre: { $regex: "Pan" } })');
    expect(badRegex.ok).toBe(false);
    expect(badRegex.friendlyError).toContain('no incluye $regex');
    expect(badRegex.friendlyError).toContain('usa un filtro de igualdad exacta');

    const badOr = await runner.execute('db.productos.find({ $or: [{ precio: 5 }, { precio: 8 }] })');
    expect(badOr.ok).toBe(false);
    expect(badOr.friendlyError).toContain('no incluye $or');
    expect(badOr.friendlyError).toContain('usa $in');

    const badPush = await runner.execute(
      'db.productos.updateOne({ _id: 1 }, { $push: { etiquetas: "nuevo" } })'
    );
    expect(badPush.ok).toBe(false);
    expect(badPush.friendlyError).toContain('no incluye $push');
    expect(badPush.friendlyError).toContain('usa $set');

    const badAggregate = await runner.execute('db.productos.aggregate([{ $match: {} }])');
    expect(badAggregate.ok).toBe(false);
    expect(badAggregate.friendlyError).toContain('no incluye aggregate()');
    expect(badAggregate.friendlyError).toContain('usa find(');

    const badUpdateMany = await runner.execute(
      'db.productos.updateMany({ categoria: "bebidas" }, { $set: { stock: 10 } })'
    );
    expect(badUpdateMany.ok).toBe(false);
    expect(badUpdateMany.friendlyError).toContain('no incluye updateMany()');
    expect(badUpdateMany.friendlyError).toContain('usa updateOne');

    const badDeleteMany = await runner.execute('db.productos.deleteMany({ categoria: "bebidas" })');
    expect(badDeleteMany.ok).toBe(false);
    expect(badDeleteMany.friendlyError).toContain('no incluye deleteMany()');
    expect(badDeleteMany.friendlyError).toContain('usa deleteOne');

    const badFindOne = await runner.execute('db.productos.findOne({ _id: 1 })');
    expect(badFindOne.ok).toBe(false);
    expect(badFindOne.friendlyError).toContain('no incluye findOne()');
    expect(badFindOne.friendlyError).toContain('usa find(');

    const badSyntax = await runner.execute('db.productos.find({ nombre: "Pan"');
    expect(badSyntax.ok).toBe(false);
    expect(badSyntax.friendlyError).toContain('llaves');
  });
});
