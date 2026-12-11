# Despliegue en GitHub Pages

1. Crea un repositorio en GitHub y sube el proyecto a la rama `main`.
2. En **Settings → Pages**, elige **Source: GitHub Actions**.
3. Cada `push` a `main` ejecuta `.github/workflows/deploy.yml`, que instala dependencias, compila y publica `dist/`.
4. El sitio queda en `https://<usuario>.github.io/<repositorio>/`.

## Ruta base

El flujo compila con `npm run build -- --base=/<nombre-del-repositorio>/`, de modo que no hace falta tocar `vite.config.ts` al cambiar de repositorio. Además, el proyecto usa `vite-plugin-singlefile`: el resultado es un único `index.html` con scripts y estilos incrustados, por lo que no depende de rutas relativas de recursos. No hay imágenes ni audio externos; el favicon va incrustado.

Si se publica en un dominio propio o en `https://<usuario>.github.io/` (repositorio con ese nombre), usa `npm run build -- --base=/`.

## Comprobación local

```bash
npm run build
npm run preview
```

## Nota sobre tipografías

Las fuentes (EB Garamond, Inter y Caveat) se cargan desde Google Fonts. Si no estuvieran disponibles, el sitio recurre a fuentes serif y sans del sistema sin perder legibilidad.
