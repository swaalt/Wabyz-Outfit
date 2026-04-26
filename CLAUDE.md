# CLAUDE.md — Wabyz Outfit

Lee este archivo antes de hacer cualquier cambio. Aplica todas las reglas sin excepción.

---

## 1. Qué es Wabyz Outfit

App de gestión de outfits y estilo personal con IA. El usuario fotografía su ropa, la organiza en un closet digital, crea combinaciones de outfits, y recibe evaluación automática por IA (Google Gemini) con puntaje, feedback y recomendaciones. Incluye avatar 2D personalizable que se viste con los outfits creados.

**Stack:** React 18 + TypeScript + Vite + Tailwind CSS + Zustand + Firebase (Auth + Firestore + Storage) + Cloud Functions + Google Gemini API + Capacitor (Android/iOS)

**Deploy web:** Vercel → repo `swaalt/Wabyz-Outfit`

**Firebase project:** `wabyz-1c345` (compartido con Wabyz-APP, colecciones separadas bajo `outfitUsers/{uid}/`)

**Repo:** `swaalt/Wabyz-Outfit`

---

## 2. Estructura del proyecto

```
src/
├── App.tsx                        # Router principal + layout desktop/mobile
├── main.tsx                       # Entry point React
├── config/
│   └── firebase.ts                # Inicialización Firebase (auth, db, storage)
├── models/
│   └── types.ts                   # TODOS los tipos TypeScript del dominio
├── store/
│   ├── useAuthStore.ts            # Zustand: usuario autenticado
│   ├── useOutfitStore.ts          # Zustand: closet, outfits, collections, avatar
│   └── useUIStore.ts              # Zustand: modales, loading, selecciones, toast
├── services/
│   ├── firestore.ts               # CRUD Firestore (17 funciones)
│   ├── storage.ts                 # Upload/delete Firebase Storage
│   ├── gemini.ts                  # Cliente frontend → Cloud Functions
│   └── recommendations.ts        # Lógica de recomendaciones local
├── hooks/
│   ├── useCloset.ts               # Integra Storage + Firestore + Gemini para prendas
│   ├── useOutfits.ts              # CRUD outfits + evaluación IA
│   ├── useCollections.ts          # CRUD colecciones manuales y auto-generadas
│   └── useAvatar.ts               # Load/save configuración del avatar
├── components/
│   ├── AvatarRenderer.tsx         # SVG 2D que dibuja avatar con prendas encima
│   ├── BottomNav.tsx              # Navegación inferior (mobile/tablet, lg:hidden)
│   ├── SideNav.tsx                # Barra lateral (desktop, hidden lg:flex)
│   ├── GarmentCard.tsx            # Card de prenda (imagen + tipo + color)
│   ├── GeminiUploadWizard.tsx     # Modal 3 pasos: elegir foto → preview → éxito
│   ├── OutfitCard.tsx             # Card de outfit con avatar preview y score
│   ├── ScoreBreakdown.tsx         # Círculo de score + 4 barras de progreso
│   └── RecommendationPanel.tsx    # Panel de recomendaciones IA + combos + qué falta
├── pages/
│   ├── Auth/Login.tsx             # Pantalla de login con Google
│   ├── Home.tsx                   # Dashboard: stats, best outfit, recientes
│   ├── Closet.tsx                 # Galería de prendas + modal upload
│   ├── OutfitBuilder.tsx          # Constructor de outfits con avatar preview
│   ├── Outfits.tsx                # Galería de outfits con sort/filter
│   ├── OutfitDetail.tsx           # Detalle: avatar, score, feedback, recomendaciones
│   ├── Collections.tsx            # Lista de colecciones (manual + auto)
│   ├── CollectionDetail.tsx       # Grid de outfits de una colección
│   ├── Avatar.tsx                 # Editor del avatar (piel, cabello, ojos, estilo)
│   └── Compare.tsx                # Comparación lado a lado de 2-3 outfits
└── styles/
    └── index.css                  # @tailwind base/components/utilities + .page-container
functions/
├── src/
│   ├── index.ts                   # Entry point Cloud Functions
│   ├── classifyGarment.ts         # CF: imagen → Gemini Vision → clasificación prenda
│   ├── evaluateOutfit.ts          # CF: prendas → Gemini Text → score + feedback
│   └── models/types.ts            # Tipos compartidos para Cloud Functions
└── package.json
```

---

## 3. Rutas de la app

| Ruta | Página | Descripción |
|------|--------|-------------|
| `/` | Home | Dashboard con stats, best outfit, recientes |
| `/closet` | Closet | Galería de prendas + subir nuevas |
| `/outfits/new` | OutfitBuilder | Crear outfit con avatar preview |
| `/outfits` | Outfits | Galería con sort/filter/comparación |
| `/outfits/:id` | OutfitDetail | Detalle + score + recomendaciones |
| `/collections` | Collections | Lista colecciones manuales y auto |
| `/collections/:id` | CollectionDetail | Outfits de una colección |
| `/avatar` | Avatar | Editor del avatar personal |
| `/compare` | Compare | Comparar 2-3 outfits |

---

## 4. Estructura Firestore

Todo bajo el proyecto Firebase `wabyz-1c345`, colecciones separadas del proyecto Wabyz-APP:

```
outfitUsers/{uid}/
├── profile/data              → UserProfile
├── closet/{garmentId}        → Garment
├── outfits/{outfitId}        → Outfit
├── collections/{collId}      → Collection
└── avatarConfig/data         → AvatarConfig
```

---

## 5. Sistema de IA (Gemini)

Dos Cloud Functions en `functions/src/`:

**`classifyGarment`**
- Input: `imageUrl` (Firebase Storage URL)
- Descarga imagen, convierte a base64, llama `gemini-1.5-flash` Vision
- Output: `{ type, color, category, season, occasions, description }`

**`evaluateOutfit`**
- Input: array de `Garment[]` + `context?` (casual, formal, etc.)
- Formatea descripciones, llama `gemini-1.5-flash` Text
- Output: `{ score: { color, style, trends, context }, feedback, suggestions, recommendations }`
- Score total: promedio de las 4 dimensiones (0-100 cada una)
- Si Gemini falla: fallback `{ color: 70, style: 70, trends: 70, context: 70 }`

**Endpoint del frontend:** `VITE_CLOUD_FUNCTION_URL` en `.env`

---

## 6. Avatar 2D

`AvatarRenderer.tsx` dibuja SVG puro (`viewBox="0 0 200 300"`):

- Cuerpo según `skinTone`: light `#FFE0BD`, medium `#D4956A`, dark `#8D5524`
- Cabello según `hairColor`: black, brown, blonde, red, gray
- Ojos según `eyes`: brown, blue, green
- **Prendas sobre el avatar:**
  - `t-shirt/shirt/top/sweater/hoodie/blazer` → torso
  - `jeans/pants/skirt/shorts` → piernas
  - `shoes/sneakers/boots` → pies
  - `dress/gown/jumpsuit` → torso + piernas
- El color de cada prenda viene de `colorNameToHex()` que mapea nombres de colores a hex

---

## 7. Reglas de código

### General
- No agregar features, refactors ni abstracciones que no pidió el usuario
- No agregar manejo de errores para casos que no pueden pasar
- Preferir editar archivos existentes antes de crear nuevos
- No crear archivos `.md` de documentación salvo que se pida explícitamente

### TypeScript
- Evitar `any`. Usar tipos precisos definidos en `src/models/types.ts`
- No usar `as` para castear salvo que sea inevitable
- Todos los tipos van en `src/models/types.ts`

### Estilos (Tailwind)
Colores del proyecto:
- `wabyz-primary` → `#7A6BAD` (morado principal)
- `ios-bg` → `#f2f2f7` (fondo gris claro)
- `ios-card` → `#ffffff` (fondo de cards)
- `ios-label` → `#3c3c43` (texto principal)
- `ios-secondary` → `#8e8e93` (texto secundario)
- `ios-separator` → `#c6c6c8` (bordes/divisores)
- `ios-red` → `#ff3b30`
- `ios-blue` → `#007aff`
- `ios-green` → `#34c759`

Border radius: `rounded-ios` → 12px

Clases comunes a usar:
- `.page-container` → `px-4 sm:px-6 lg:px-8 max-w-md sm:max-w-2xl lg:max-w-5xl mx-auto py-4`
- `bg-white rounded-ios shadow-sm` → card estándar
- `bg-wabyz-primary text-white` → botón primario
- `bg-ios-bg border border-ios-separator` → botón secundario

### Zustand
- `useAuthStore` → auth (user, isLoading, signInWithGoogle, signOut)
- `useOutfitStore` → datos (closet, outfits, collections, avatarConfig)
- `useUIStore` → UI state (modales, loading, toast, selección comparación)
- No crear stores nuevos sin necesidad real

### Iconos
- Preferir SVG inline (sin librerías de iconos)
- Los emojis en la app actual son placeholders aceptables para ahora

---

## 8. Layout responsive

| Contexto | Componente activo |
|----------|-------------------|
| Mobile / Tablet (`< lg`) | `BottomNav` (fija abajo) |
| Desktop (`lg+`) | `SideNav` (fija izquierda, w-60) |

En `App.tsx` el layout está dividido:
```tsx
// Desktop
<div className="hidden lg:flex">
  <SideNav />
  <main className="flex-1 ml-60">...</main>
</div>
// Mobile/Tablet
<div className="lg:hidden pb-20">
  ...
  <BottomNav />
</div>
```

Patrón base para páginas:
```tsx
<div className="page-container">
  {/* contenido */}
</div>
```

---

## 9. Variables de entorno

Ver `.env.example`. Crear `.env` con:

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_GEMINI_API_KEY=
VITE_CLOUD_FUNCTION_URL=    ← URL base de las Cloud Functions desplegadas
```

La variable `VITE_GEMINI_API_KEY` la usa directamente el frontend solo si se llama sin Cloud Functions. En producción, la key real está en `functions/.env` (nunca en el cliente).

---

## 10. Comandos útiles

```bash
# Desarrollo
npm run dev

# Build
npm run build

# Deploy web
npm run deploy:vercel
npm run deploy:firebase

# Deploy Cloud Functions
npm run deploy:functions

# Android (Capacitor)
npm run cap:add:android     # primera vez
npm run cap:sync            # después de cada build
npm run cap:open            # abrir en Android Studio
```

---

## 11. Estado de habilitación en Firebase Console

Para que la app funcione completamente, en Firebase Console (`wabyz-1c345`):

- [ ] Authentication → **Google** habilitado como proveedor
- [ ] Authentication → **Authorized domains**: agregar dominio de producción
- [ ] Firestore → crear base de datos en producción
- [ ] Storage → habilitar Firebase Storage
- [ ] Cloud Functions → deployer con `npm run deploy:functions` y copiar URL a `VITE_CLOUD_FUNCTION_URL`
