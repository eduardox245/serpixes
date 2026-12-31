import fs from 'node:fs';
import path from 'node:path';

/**
 * Parche quirúrgico de compatibilidad Swift 6.2 (Xcode 26) para expo-modules-jsi 58.0.24.
 * 1) Marca `UncheckedSendable` y `NonisolatedUnsafeVar` como `@usableFromInline`
 *    para que puedan usarse dentro de funciones `@inlinable`.
 * 2) Reemplaza los `nonisolated(unsafe)` capturados por `JavaScriptActor.assumeIsolated`.
 */
const base = path.join(
  process.cwd(),
  'node_modules',
  'expo-modules-jsi',
  'apple',
  'Sources',
  'ExpoModulesJSI'
);

const dryRun = process.argv.includes('--dry-run');

const patches = [
  {
    file: path.join(base, 'Utilities', 'UncheckedSendable.swift'),
    from: `internal struct UncheckedSendable<Value>: @unchecked Sendable {
  let value: Value

  init(_ value: Value) {
    self.value = value
  }
}`,
    to: `@usableFromInline
internal struct UncheckedSendable<Value>: @unchecked Sendable {
  @usableFromInline let value: Value

  @usableFromInline init(_ value: Value) {
    self.value = value
  }
}`,
  },
  {
    file: path.join(base, 'Utilities', 'NonisolatedUnsafeVar.swift'),
    from: `internal final class NonisolatedUnsafeVar<VarType>: Sendable {
  nonisolated(unsafe) var value: VarType! = nil

  init() {}

  init(_ value: VarType) {
    self.value = value
  }
}`,
    to: `@usableFromInline
internal final class NonisolatedUnsafeVar<VarType>: Sendable {
  @usableFromInline nonisolated(unsafe) var value: VarType! = nil

  @usableFromInline init() {}

  @usableFromInline init(_ value: VarType) {
    self.value = value
  }
}`,
  },
  {
    file: path.join(base, 'Runtime', 'Values', 'JavaScriptObject.swift'),
    from: `    nonisolated(unsafe) let slot = buffer.baseAddress!
    expo.emplaceUndefined(slot)
    defer {
      expo.destroyValues(slot, 1)
    }
    // The runtime can't be deallocated during a call on its JavaScript thread, so it's borrowed without
    // a retain.
    try runtime._withUnsafeGuaranteedRef { runtime in
      try JavaScriptActor.assumeIsolated {
        try encode(JavaScriptValue.Slot(slot), runtime)
      }
    }
    body(slot.pointee)`,
    to: `    let slot = UncheckedSendable(buffer.baseAddress!)
    expo.emplaceUndefined(slot.value)
    defer {
      expo.destroyValues(slot.value, 1)
    }
    // The runtime can't be deallocated during a call on its JavaScript thread, so it's borrowed without
    // a retain.
    try runtime._withUnsafeGuaranteedRef { runtime in
      try JavaScriptActor.assumeIsolated {
        try encode(JavaScriptValue.Slot(slot.value), runtime)
      }
    }
    body(slot.value.pointee)`,
  },
  {
    file: path.join(base, 'Runtime', 'Values', 'JavaScriptFunction.swift'),
    from: `      nonisolated(unsafe) let arguments = storage.baseAddress!
      nonisolated(unsafe) let result = arguments + argumentCount
      for index in 0...argumentCount {
        expo.emplaceUndefined(arguments + index)
      }
      defer {
        expo.destroyValues(arguments, argumentCount + 1)
      }
      try JavaScriptActor.assumeIsolated {
        try emplacing(JavaScriptValuesBuffer(runtime, start: arguments, count: argumentCount), runtime)
      }
      try throwCppErrorUnlessSucceeded(
        expo.callFunctionInto(runtime.pointee, pointee, arguments, argumentCount, result)
      )
      try JavaScriptActor.assumeIsolated {
        try withResult(JavaScriptUnownedValue(runtime.pointee, result), runtime)
      }`,
    to: `      let arguments = UncheckedSendable(storage.baseAddress!)
      let result = UncheckedSendable(arguments.value + argumentCount)
      for index in 0...argumentCount {
        expo.emplaceUndefined(arguments.value + index)
      }
      defer {
        expo.destroyValues(arguments.value, argumentCount + 1)
      }
      try JavaScriptActor.assumeIsolated {
        try emplacing(JavaScriptValuesBuffer(runtime, start: arguments.value, count: argumentCount), runtime)
      }
      try throwCppErrorUnlessSucceeded(
        expo.callFunctionInto(runtime.pointee, pointee, arguments.value, argumentCount, result.value)
      )
      try JavaScriptActor.assumeIsolated {
        try withResult(JavaScriptUnownedValue(runtime.pointee, result.value), runtime)
      }`,
  },
  {
    file: path.join(base, 'Coding', 'JavaScriptCodable+Containers.swift'),
    from: `      nonisolated(unsafe) let base = buffer.baseAddress
      nonisolated(unsafe) var initialized = 0
      // Also when \`Element.decode\` throws, so the elements decoded so far are deinitialized.
      defer {
        initializedCount = initialized
      }
      try JavaScriptActor.assumeIsolated {
        try array.forEachUnowned(count: count) { element in
          (base.unsafelyUnwrapped + initialized).initialize(to: try Element.decode(element, in: runtime))
          initialized += 1
        }
      }`,
    to: `      let base = UncheckedSendable(buffer.baseAddress)
      let initialized = NonisolatedUnsafeVar(0)
      // Also when \`Element.decode\` throws, so the elements decoded so far are deinitialized.
      defer {
        initializedCount = initialized.value
      }
      try JavaScriptActor.assumeIsolated {
        try array.forEachUnowned(count: count) { element in
          (base.value.unsafelyUnwrapped + initialized.value).initialize(to: try Element.decode(element, in: runtime))
          initialized.value += 1
        }
      }`,
  },
];

let matchedCount = 0;
for (const p of patches) {
  if (!fs.existsSync(p.file)) {
    console.error('MISSING:', p.file);
    process.exit(1);
  }
  const raw = fs.readFileSync(p.file, 'utf8');
  const norm = raw.replace(/\r\n/g, '\n');
  if (!norm.includes(p.from)) {
    if (norm.includes(p.to)) {
      console.log('ALREADY PATCHED:', path.basename(p.file));
      matchedCount++;
      continue;
    }
    console.error('PATTERN NOT FOUND IN:', path.basename(p.file));
    process.exit(1);
  }
  matchedCount++;
  if (!dryRun) {
    fs.writeFileSync(p.file, norm.replace(p.from, p.to), 'utf8');
    console.log('PATCHED OK:', path.basename(p.file));
  } else {
    console.log('DRY-RUN MATCH OK:', path.basename(p.file));
  }
}

console.log(`All ${matchedCount}/${patches.length} Swift 6.2 patches verified.`);
