# 📱 Template React Native

La base que uso para empezar una app con React Native y Expo: login, navegación, estado y conexión con una API ya organizados.

## Qué incluye

- **Pantallas de login y registro**, con formularios validados.
- **Navegación** por stack y por tabs.
- **Sesión** con Zustand y almacenamiento local.
- **Cliente HTTP** detrás de un adaptador, para poder cambiar de librería sin tocar el resto.
- **Estilos** con NativeWind (Tailwind CSS para React Native).

Usa las mismas rutas de autenticación que [template-nest](https://github.com/ZoeBarrios/template-nest).

## Stack

React Native 0.81 · Expo 54 · TypeScript · NativeWind · React Navigation · Zustand · React Hook Form y Zod · Axios

## Estructura

```
src/
  adapters/         HTTP y almacenamiento
  config/           cliente de la API y dependencias
  core/             tipos y utilidades compartidas
  domain/           entidades y casos de uso
  infrastructure/   repositorios que hablan con la API
  presentation/     pantallas, componentes, navegación, hooks y estado
```

## Cómo usarlo

Podés tocar **Use this template** en GitHub o clonarlo:

```bash
git clone https://github.com/ZoeBarrios/template-rn.git mi-app
cd mi-app
npm install
```

Creá un archivo `.env` en la raíz con la dirección de tu API:

```env
# La IP de tu computadora en la red local, no localhost
EXPO_PUBLIC_API_URL=http://192.168.0.10:3000
```

```bash
npm start
```

## Licencia

[MIT](LICENSE)

---

Hecho por [Zoe Barrios](https://zoemb.site)
