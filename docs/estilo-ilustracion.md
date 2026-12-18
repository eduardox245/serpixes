# Guía de Estilo de Ilustración — El Mundo de Byte

Esta mini guía define la línea gráfica común para todas las regiones del camino de aprendizaje de **Serpixes**, de modo que los escenarios, la senda, los accesorios y la mascota **Byte** se sientan parte del mismo mundo ilustrado.

---

## 1. Principio visual central
- **Estilo**: ilustración editorial moderna de libro ilustrado / juego de aventura acogedor, con **formas suaves con volumen** (degradados de luz, sombra proyectada y luz de contorno) y **contornos oscuros uniformes** teñidos del propio color de cada objeto (nunca negro puro `#000000`).
- **Prohibiciones absolutas**:
  - Cero clip-art plano sin luz ni volumen.
  - Cero texto incrustado dentro de las ilustraciones.
  - Cero objetos cotidianos de ejercicios (bodegas, balanzas, cajas registradoras) flotando en el escenario: esos pertenecen al contenido pedagógico de las lecciones, no al mundo de Byte.
  - Cero referencias a otras apps o personajes existentes.

---

## 2. Contorno, luz y volumen
| Propiedad | Regla |
| --- | --- |
| **Grosor de contorno** | Uniforme, equivalente a `3.5–4.5 px` en un lienzo de `640 px` (más fino en planos lejanos: `0–1.5 px` para reforzar la profundidad atmosférica). |
| **Color de contorno** | Tono oscurecido y saturado del propio objeto (por ejemplo, verde bosque `#16382C` para follaje, índigo `#18214A` para piedra o madera). |
| **Dirección de luz (Día)** | Superior izquierda (`~35°`), cálida suave (`#FFF6D6`), con rayos filtrados en bosques o reflejos suaves en arena/agua. |
| **Dirección de luz (Noche / Atardecer)** | Luz de luna fría superior derecha (`#C8D8FF`) + fuentes cálidas locales (luciérnagas `#FFC93C`, faroles `#FF8A24`, cristales `#3DDC97`) con halo suave. |
| **Profundidad por capas (4 a 6 capas)** | 1) Cielo con degradado, 2) Siluetas lejanas (montañas/árboles, contraste bajo), 3) Plano medio (hito de la región, vegetación), 4) Suelo + senda integrada al terreno, 5) Primer plano (hojas, piedras, partículas ambientales con parallax), 6) Nodos interactivos y Byte. |

---

## 3. Paleta por región (Día / Noche)

| Región (Curso) | Acento de unidad | Día (Modo claro) | Noche / Atardecer (Modo oscuro) | Tipo de camino |
| --- | --- | --- | --- | --- |
| **1. El Claro del Nido** (Fundamentos) | Violeta `#6A4FE8` / Azul `#2672F0` | Cielo `#BFE0FF → #EAF5FF`, follaje `#2E7D5B / #48A878`, suelo `#D2E8C4`, piedra musgosa `#C5C9BE` | Cielo `#121833 → #252354`, follaje `#132B33`, suelo `#182136`, piedra `#38415E`, luciérnagas `#FFC93C` | Senda de piedras con musgo (U1) y puente de tablones sobre arroyo (U2) |
| **2. La Selva del Templo** (Python) | Esmeralda `#15935F` / Naranja `#D9640A` | Cielo `#BCEFD8`, selva `#1C6E4E`, templo piedra cálida `#D9C5A0` | Cielo `#0F212B`, selva `#0F2E2A`, antorchas `#FF8A24`, runas `#3DDC97` | Calzada de losas antiguas con lianas y escalones de templo |
| **3. Las Dunas del Rayo** (JavaScript) | Ámbar `#D98A00` | Cielo `#FFE6A8 → #FFF7DE`, dunas `#E8B25D / #D4933B`, pirámide `#C97E36` | Cielo `#1D1736 → #3B234A`, dunas `#4D3554`, relámpagos `#FFC93C` | Huellas onduladas de serpiente en la arena dorada |
| **4. La Villa de los Colores** (HTML/CSS) | Naranja `#E86F0C` | Cielo `#FFD8C2`, tejados terracota/azul/menta, adoquines crema | Cielo `#24172E`, ventanas encendidas `#FFC93C`, guirnaldas de luz | Callejuela empedrada con pinceladas de color |
| **5. Las Bóvedas de Cristal** (SQL) | Azul `#2672F0` | Caverna iluminada `#C8E0FF`, cristales `#3D8BFF / #7C63FF`, roca `#8EA4C8` | Caverna profunda `#10172E`, cristales bioluminiscentes `#3DDC97 / #3D8BFF` | Pasarela de roca tallada entre vetas de cristal |
| **6. El Archipiélago Mensajero** (APIs REST) | Índigo `#4B5BF0` | Cielo marino `#C9D4FF`, mar `#4F94F0`, muelles de madera `#C48B52` | Cielo `#121633`, mar nocturno `#192852`, faros cálidos `#FF8A24` | Muelles, puentes colgantes y tablones sobre el agua |

---

## 4. Nivel de detalle y rendimiento
- **Fondos ilustrados (WebP)**: máximo **200 KB** por capa, relación panorámica adaptable sin distorsión, cargados con `loading="lazy"` o bajo demanda por región.
- **Animación ambiental**: solo `transform` y `opacity` a 60 fps (hojas que se mecen, luciérnagas, ondas de agua, polvo suave). Se pausa automáticamente cuando la pestaña está oculta y se desactiva si el usuario activa *Reducir movimiento*.
- **Estela de progreso**: los tramos completados brillan con la estela luminosa de Byte (`#3DDC97` → acento de la unidad); los tramos pendientes permanecen apagados para dar lectura inmediata del avance.
