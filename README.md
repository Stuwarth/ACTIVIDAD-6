This is a new [**React Native**](https://reactnative.dev) project, bootstrapped using [`@react-native-community/cli`](https://github.com/react-native-community/cli).

# 📚 BookFinderApp — React Native

Discover, buscar y guardar tus libros favoritos con una experiencia móvil fluida, moderna y minimalista.

![Platform](https://img.shields.io/badge/platform-Android%20%7C%20iOS-4F46E5)
![React Native](https://img.shields.io/badge/React%20Native-0.x-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript)
![License](https://img.shields.io/badge/license-MIT-10B981)

---

## ✨ Características

- Minimal UI con tipografía, espaciado y colores consistentes.
- Búsqueda con autocompletado (typeahead) y resultados en paralelo.
- Filtro por icono en la barra (Todos, Título, Autor, Editorial) con menú animado y persistencia.
- Lista con animaciones sutiles, skeleton loaders y estado vacío elegante.
- Pull-to-refresh y paginación con indicador de fin de lista.
- Favoritos con swipe-to-remove, confirmación y toast nativo en Android.
- Pantalla de detalles pulida con cabecera y botón de favorito en el header.
- Gestos fluidos con `react-native-gesture-handler` e iconos con `react-native-vector-icons`.
- Modo claro/oscuro del sistema (base preparada) y manejo coherente de StatusBar.

---

## 🧭 Navegación principal

- `Buscar` — Búsqueda por texto con sugerencias y filtros.
- `Favoritos` — Tu colección, con swipe para eliminar.
- `Detalles` — Información del libro, portada grande, y toggle de favorito en el header.

---

## 📸 Screenshots

> Coloca tus capturas en `docs/screenshots/` y actualiza las rutas si quieres que se muestren aquí.

| Búsqueda (vacía) | Resultados | Detalle | Favoritos |
|---|---|---|---|
| ![Búsqueda vacía](docs/screenshots/search-empty.jpg) | ![Resultados](docs/screenshots/search-results.jpg) | ![Detalle](docs/screenshots/details.jpg) | ![Favoritos](docs/screenshots/favorites.jpg) |

---

## 🛠️ Stack técnico

- React Native + TypeScript
- React Navigation (Stack + Bottom Tabs)
- `react-native-gesture-handler` (gestos y swipe)
- `react-native-vector-icons` (Ionicons)
- AsyncStorage para favoritos y preferencias (filtro)
- Google Books API (búsqueda y sugerencias)

---

## 📦 Librerías utilizadas

- __React Navigation__
  - `@react-navigation/native`
  - `@react-navigation/native-stack`
  - `@react-navigation/bottom-tabs`
  - Pares nativos: `react-native-screens`, `react-native-safe-area-context`
- __Gestos__: `react-native-gesture-handler`
- __Iconos__: `react-native-vector-icons` (Ionicons)
- __Almacenamiento__: `@react-native-async-storage/async-storage`
- __Búsqueda/API__: Utilidad propia `src/utils/booksApi.ts` (Google Books API)

---

## ⚙️ Configuración rápida

1) Instala dependencias JS
```bash
npm install
# o
yarn
```

2) Instala librerías (con pares nativos) usadas en el proyecto
```bash
# React Navigation núcleo + dependencias
npm install @react-navigation/native
npm install react-native-screens react-native-safe-area-context

# Stacks y Tabs
npm install @react-navigation/native-stack @react-navigation/bottom-tabs

# Gestos
npm install react-native-gesture-handler

# Iconos
npm install react-native-vector-icons

# Almacenamiento
npm install @react-native-async-storage/async-storage
```

3) iOS: CocoaPods (si aplica)
```bash
cd ios && pod install && cd ..
```

4) Android: permisos y build
- El proyecto ya incluye `android.permission.INTERNET` y `android.permission.VIBRATE` en `android/app/src/main/AndroidManifest.xml`.
- Asegúrate de tener un emulador o dispositivo conectado.
```bash
npm run android
# o
yarn android
```

5) iOS: ejecutar
```bash
npm run ios
# o
yarn ios
```

6) Inicia Metro (si no se inició automáticamente)
```bash
npm start
# o
yarn start
```

Consejos:
- Si Metro se queda colgado, prueba con `npm start -- --reset-cache`.
- En Android, si el dispositivo no conecta, prueba `adb reverse tcp:8081 tcp:8081`.

Notas específicas:
- `react-native-gesture-handler`: importa al inicio en `index.js`:
  ```js
  import 'react-native-gesture-handler';
  ```
- `react-native-vector-icons`: con autolinking suele bastar. Si no ves iconos en Android tras instalar, reconstruye la app. Como alternativa, ejecuta:
  ```bash
  npx react-native-asset
  ```
- `@react-native-async-storage/async-storage`: requiere rebuild tras instalar.

---

## 🔑 Variables y APIs

- Google Books API: se consume sin API key para búsquedas públicas básicas.
- Utilidad de API en `src/utils/booksApi.ts` (paginación, debounce, sugerencias).

---

## 📁 Estructura de carpetas (resumen)

```
src/
  App.tsx                 # Navegación principal, tabs y theme
  components/
    BookListItem.tsx      # Tarjetas con animación sutil
  screens/
    SearchScreen.tsx      # Búsqueda, sugerencias, filtros, loaders
    FavoritesScreen.tsx   # Lista y swipe-to-remove con confirmación
    DetailsScreen.tsx     # Detalles del libro y toggle de favorito
  utils/
    booksApi.ts           # Llamadas a Google Books API
    favorites.ts          # Persistencia con AsyncStorage
```

---

## 🧪 Calidad y UX

- Debounce en búsqueda y sugerencias para evitar spam de requests.
- Skeleton loaders y estados de error con reintento.
- Toast en Android al eliminar de favoritos.
- Menú de filtros con overlay y animaciones (fade/scale) y vibración suave.

---

## 🤝 Contribuir

1) Crea un branch desde `main`.
2) Commits descriptivos y pequeños.
3) Abre un PR explicando cambios, capturas si aplica.

---

## 📝 Licencia

Este proyecto está bajo licencia MIT.

---

# Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.
