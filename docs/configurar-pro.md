# Guía para configurar Serpixes Pro (Google Play Console + RevenueCat)

Por defecto, Serpixes corre en **MODO PRUEBA** (`VITE_ENABLE_REAL_BILLING=false`): puedes probar el Paywall, simular compras mensual/anual, cancelaciones, periodo de gracia y expiración desde **Perfil → Simulador de Plan Pro** sin cobrar un centavo ni subir la app a Play Store.

Cuando decidas activar cobros reales en Android, sigue estos pasos.

---

## 1. Crear las suscripciones en Google Play Console (precios en soles)
1. Sube primero tu archivo `release-mobile/Serpixes-1.0.0.aab` a la pista **Pruebas internas (Internal testing)** de Google Play Console (no hace falta publicarla al público todavía).
2. En el menú izquierdo entra a **Monetizar → Productos → Suscripciones → Crear suscripción**.
3. Crea dos suscripciones con estos identificadores exactos (coinciden con `src/config/proConfig.ts`):
   - **`pro_mensual`** — Nombre: *Serpixes Pro Mensual* · Periodo: 1 mes · Precio sugerido: **S/ 14.90** (configurable).
   - **`pro_anual`** — Nombre: *Serpixes Pro Anual* · Periodo: 1 año · Precio sugerido: **S/ 119.00** · Opcional: agrega una oferta de **prueba gratuita de 7 días**.
4. Activa ambos planes base y ofertas.

---

## 2. Conectar RevenueCat con Google Play y Firebase
1. Crea una cuenta gratuita en https://app.revenuecat.com (gratis hasta US\$ 2,500 de ingresos mensuales).
2. Crea el proyecto **Serpixes** y agrega la app **Google Play Store** (`com.serpixes.app`) siguiendo el asistente de Service Account JSON de Google Play.
3. En RevenueCat crea:
   - **Entitlement (Derecho):** `pro`
   - **Offering (Oferta):** `default` con dos paquetes: `$rc_annual` (`pro_anual`) y `$rc_monthly` (`pro_mensual`), ambos vinculados al derecho `pro`.
4. (Recomendado) Activa la integración **RevenueCat → Firebase** para que RevenueCat sincronice automáticamente `users/{uid}/entitlements/main` en Cloud Firestore (así la app de Windows reconoce el plan Pro de la cuenta automáticamente!).
5. Copia tu **Public Android API Key** de RevenueCat (`goog_...`) y ponla en tu `.env` local:
   ```env
   VITE_ENABLE_REAL_BILLING=true
   VITE_REVENUECAT_ANDROID_API_KEY=goog_TU_CLAVE_PUBLICA
   ```

---

## 3. Probar compras reales sin gastar dinero (License Testers)
1. En **Google Play Console → Configuración → Pruebas de licencias**, agrega tu correo de Gmail como tester de licencia.
2. En tu pista **Pruebas internas**, agrega el mismo correo, abre el enlace de invitación en tu celular Android e instala la app desde Play Store.
3. Al tocar **Probar / Activar Pro**, Google Play mostrará *"Tarjeta de prueba, siempre se aprueba"* y renovará en minutos (en lugar de meses) para que puedas verificar todo el ciclo real sin cobro.

### Lista de comprobación manual para compras reales
- [ ] Los precios mostrados en el Paywall coinciden con los precios configurados en Google Play (en soles) y el porcentaje *"Ahorra X %"* se calcula desde esos precios reales.
- [ ] Al comprar `pro_anual` aparece la celebración con confeti dorado, Byte Pro con capa y la fecha real de renovación.
- [ ] Al tocar **Administrar suscripción** se abre la pantalla de suscripciones de Google Play.
- [ ] Al desinstalar, reinstalar y tocar **Restaurar compras**, el plan Pro vuelve a activarse.
- [ ] En **Modo Avión**, Pro sigue activo durante el periodo de gracia de 72 horas.
- [ ] Al cancelar desde Google Play, el estado pasa a *"Cancelado (activo hasta fin)"* y vuelve a Free al vencer.

---

## 4. Reglas por plataforma (cumplimiento)
- **Android:** compras digitales exclusivamente por **Google Play Billing** (vía RevenueCat).
- **Windows (Electron):** **NO** vende Pro dentro de la app; reconoce el plan Pro de tu cuenta y muestra *"Gestiona tu plan desde la app de Android"*.
- **iOS:** ventas desactivadas hasta decidir publicar en la App Store (en ese momento se habilitaría StoreKit / Apple In-App Purchase vía RevenueCat).
