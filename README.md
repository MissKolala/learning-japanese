# Aprende Japonés

Aplicación en español para aprender japonés paso a paso. Visita https://misskolala.github.io/learning-japanese/course para usar la app. Puedes instalarla en tu móvil desde el navegador, pero requiere conexión para ser usada.

La aplicación cuenta con tres secciones:
- Curso: para ir aprendiendo japonés paso a paso.
- Vocabulario: 

## Desarrollo (WIP)

Estructura de carpetas:

- `/content`: para añadir nuevas `entries` a las secciones Curso, Vocabulario y Gramática. También para añadir el contenido de dichas `entries`.
- `/src`:
  - `/app`: enrutado y boilerplate.
  - `/features`: páginas y componentes asociados. A la espera de separarla en `/pages` y `/components`.
  - `/shared`: elementos comunes de manejo de datos, traducciones, tipos, utils y algún componente.
- `index.css`: colores del tema y otras configuraciones de estilos comunes.

Aunque hay menciones a tests, es solo parte de la boilerplate. Realmente no hay tests.

## TODOs

- Utilizar iconos más personalizados en lugar de emojis.
- Refactorizar la carpeta `features` para separarla en `pages` y `components`. Después, mover los componentes de `/shared/ui` a `/components/common`.
- Refactorizar la carpeta `shared`. Quizá estaría mejor sacando todo de ella y moviendo los utils, hooks, etc. repartidos por el código a cada carpeta correspondiente.
- En los ejercicios de respuesta múltiple (`match`), mostrar también el kana al realizar la corrección.
- En la sección de Vocabulario, permitir estudiar (ejercicio de tarjetas) las no aprendidas.
- En la sección de Vocabulario, permitir realizar cualquiera de los ejercicios solo para las aprendidas.
- En la sección de Vocabulario, permitir que se pueda marcar una palabra como aprendida o no aprendida desde cualquier tipo de ejercicio, no solo desde las tarjetas de estudio.
- Debuggear la exportación/importación de datos. Dio un error puntual, aunque puede que esté arreglado. 

## Scripts

Scripts generales (no hay tests todavía):

```sh
npm install
npm run dev      # development server (http://localhost:5173/learning-japanese/)
npm run test     # tests
npm run lint     # lint
npm run build    # production build in dist/
npm run preview  # serve the build (needed to try offline / install)
```

Cada push a `main` despliega en GitHub Pages gracias a `.github/workflows/deploy.yml`.
