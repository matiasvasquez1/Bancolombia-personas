# Rediseño Bancolombia Personas

Proyecto final de **Desarrollo Frontend** (Universidad de Caldas, 2026). Recrea la página de Bancolombia Personas y le aplica mejoras basadas en cuatro quejas reales de usuarios.

> Proyecto académico. No es un sitio oficial y todos los datos son simulados.

## Ejecutar

```bash
npm install
npm run dev
```

Abre http://localhost:5173

**Datos de prueba (Sucursal Virtual):** usuario `demo` · clave `1234` · Clave Dinámica `123456`

En cualquier página, el botón **✨ Ver mejoras** resalta lo que cambia frente a la página original.

## Mejoras principales

| Queja              | Mejora                                                                                      |
| ------------------ | ------------------------------------------------------------------------------------------- |
| Menús saturados    | Menú de 5 categorías (card sorting), buscador de trámites con sugerencias y accesos rápidos |
| Login confuso      | Login en una sola vista, temporizador de la Clave Dinámica y aviso de intentos restantes    |
| Comisiones ocultas | Comparador Transfiya vs. ACH y resumen con comisión, 4x1000 y tiempo antes de confirmar     |
| Errores genéricos  | "Tu dinero está intacto", código de caso y estado de canales en vivo                        |

## Tecnologías

React 18 · Vite · React Router · Context API · Custom hooks (`useCountdown`, `useFetch`, `useSessionStorage`) · CSS Modules

## Estructura

```
src/
  components/   header, buscador, footer y componentes reutilizables
  context/      sesión de la Sucursal Virtual
  hooks/        custom hooks
  pages/        home · tramites · sucursal
  styles/       variables (tokens) y estilos globales
public/data/    trámites y preguntas en JSON (consumidos con fetch)
```

## Integrantes

| Integrante            | Parte                                                         |
| --------------------- | ------------------------------------------------------------- |
| Matías Vásquez García | Base del proyecto, Home, header y buscador, mejoras del curso |
| Daniel Giraldo        | Trámites digitales, Centro de ayuda y Estado de canales       |
| Juan Pablo Arias      | Login, Inicio, Transferencia y Resultado                      |
