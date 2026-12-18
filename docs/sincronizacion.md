# Sincronización en la nube (Cloud Firestore) — Serpixes

Serpixes es **offline-first**: todo funciona sin cuenta y sin internet en IndexedDB / Electron `userData`. Cuando inicias sesión con Google, el motor de sincronización (`useSyncStore` + `firestoreSyncService`) respalda y combina tu progreso en segundo plano.

---

## 1. Modelo de datos en Cloud Firestore

| Ruta del documento | Quién escribe | Contenido |
| --- | --- | --- |
| `users/{uid}/profile/main` | Cliente (solo dueño) | `displayName`, `email`, `photoURL`, `goal`, `experienceLevel`, `updatedAt` |
| `users/{uid}/progress/main` | Cliente (solo dueño) | `xp`, `dailyXp`, `dailyXpDate`, `streakDays`, `activeDaysHistory`, `frozenDaysHistory`, `gems`, `completedLessons`, `claimedChests`, `unlockedAchievements`, `reviewQueue`, `updatedAt` |
| `users/{uid}/settings/main` | Cliente (solo dueño) | `theme`, `soundEnabled`, `soundVolume`, `bytePresence`, `dailyGoalXp`, `reminder*`, `ownedAccessories`, `equippedAccessories`, `updatedAt` |
| `users/{uid}/entitlements/main` | **Solo servidor / RevenueCat** (`allow write: if false`) | `plan` (`free` \| `pro`), `status`, `expiresAt`, `updatedAt` |

---

## 2. Cuándo sincroniza
1. **Al abrir la app** con sesión activa.
2. **Tras cada cambio** en progreso, ajustes o accesorios de Byte (con debounce de 1.5 segundos en segundo plano).
3. **Al recuperar conexión a internet** (`window` evento `online`).
4. **Manualmente** al tocar la píldora discreta de estado en **Perfil → Cuenta**.

---

## 3. Algoritmo determinista de resolución de conflictos (`src/core/sync/conflictResolver.ts`)

Cuando dos dispositivos (por ejemplo celular sin conexión y PC con conexión) modifican la misma cuenta simultáneamente:

- **Lecciones completadas (`completedLessons`)**: **unión de conjuntos**. Si ambos completaron la misma lección, se conserva el máximo de `bestAccuracy`, `completions` y `masteryLevel`, y la fecha `completedAt` más antigua.
- **XP total, gemas, protectores de racha y repasos**: **máximo monótono** (`Math.max(local, cloud)`).
- **Racha (`streakDays`)**: **recalculada desde la unión de fechas** (`activeDaysHistory` ∪ `frozenDaysHistory`), caminando hacia atrás desde hoy o ayer. Los días congelados mantienen viva la cadena sin inflar días activos.
- **Cofres reclamados, logros y accesorios comprados (`ownedAccessories`)**: **unión de conjuntos** (nunca se pierde un logro ni un accesorio comprado).
- **Ajustes, perfil, curso activo y accesorios equipados**: **última escritura gana (`updatedAt`)**.

---

## 4. Cómo publicar las reglas `firestore.rules` en Firebase Console
1. Abre https://console.firebase.google.com → tu proyecto **Serpixes** (`serpixess`).
2. En el menú izquierdo entra a **Compilación → Firestore Database**.
3. Si aún no creaste la base de datos, pulsa **Crear base de datos** → elige una región cercana → modo **Producción**.
4. Entra a la pestaña **Reglas (Rules)**, borra el contenido anterior, copia todo el archivo `firestore.rules` de la raíz de este proyecto y pulsa **Publicar**.
