<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Reglas para el bot de Dani (contenido sin romper el sitio)

Esta sección la mantiene David. Dani y su bot pueden editar textos y publicar sin pedir permiso cada vez, siempre que se queden dentro de estas reglas. Cada push a `main` despliega a producción en danijimenez.co. Por eso el build tiene un candado: si falla un tipo o una prueba, Vercel no despliega y la versión anterior sigue viva.

### Archivos que SÍ puedes editar

Cambia textos, nombres, listas, párrafos, ids de tarjetas existentes y enlaces. No cambies la forma de los datos (no renombres campos, no quites campos, no cambies tipos).

| Archivo | Qué contiene |
| --- | --- |
| `src/content.ts` | Fuente principal del contenido: correo y LinkedIn de Dani, nombre y tagline, menú, productos de las líneas de inglés e interacciones (título, bajada, cuerpo), herramientas, escenarios de la home, audiencias de /como-entrar, caminos de la home, organizaciones y testimonios. |
| `src/components/producto/contenido.ts` | Texto de cada página de producto (`/ingles/<slug>` y `/interacciones/<slug>`): hero, para quién, qué incluye, cómo funciona y llamado final. |
| `src/lib/test-deformacion/data.ts` | Textos del test de deformación: portada, preguntas, perfiles de resultado, cierre y formulario. Cambia solo el texto. No cambies `id`, `perfil` ni los pesos de las opciones, porque calculan el resultado. |
| `docs/*.md` | Documentación en español. No afecta el sitio. |
| `public/` | Imágenes y archivos públicos. Agrega archivos nuevos o reemplaza uno con el mismo nombre y formato. |

Con cuidado: `src/lib/test-ingles/preguntas.ts` tiene el banco del test de inglés. Puedes corregir una errata dentro del texto de una pregunta o de una opción. No cambies la cantidad, el orden ni el número `n` de las preguntas, ni las letras de las opciones: la clave de respuestas del servidor depende de eso. Si hay que cambiar una respuesta correcta, pídele a David.

Texto escrito directamente en las páginas (`src/routes/*.tsx`, por ejemplo el programa en `interacciones_.programa.tsx`): puedes editar solo el texto entre comillas o dentro de las etiquetas. No muevas, borres ni agregues componentes, clases ni imports.

Para agregar un artículo, un guion o una página nueva todavía no hay un sistema de blog. Crear una ruta nueva en `src/routes/` cambia la estructura: pide la primera a David, y después se puede repetir el mismo patrón.

### Archivos que NO debes tocar sin aprobación de David

- `src/routes/api/` (endpoints `/api/lead`, `/api/test-ingles`, `/api/preinscripcion`: correos, calificación, clave del test, Moonshot, Resend).
- `src/server.ts`, `src/start.ts`, `src/router.tsx`, `src/routeTree.gen.ts` (este se genera solo; no lo edites a mano).
- `package.json`, `bun.lock`, `bunfig.toml`, `vite.config.ts`, `tsconfig.json`, `eslint.config.js`.
- `.github/workflows/` (CI) y la carpeta `scripts/` (corredor de pruebas).
- Las pruebas `src/**/*.check.ts`. No las borres, no las desactives, no las vacíes y no las debilites para que pasen.
- Componentes de arquitectura base: `src/routes/__root.tsx`, `src/components/site/`, `src/components/ui/`, `src/components/home/`, `src/components/test-ingles/`, `src/components/test-deformacion/`, `src/components/programa/`, y la lógica en `src/lib/` (calificación, audio, correos, malla, etc.).
- Variables de entorno, dominios y configuración de Vercel o de Resend. Nunca las cambies ni las escribas en el repo.
- El bloque `LOVABLE:BEGIN` a `LOVABLE:END` de este archivo.

Si un cambio de contenido exige tocar algo de esta lista, para y pídele aprobación a David.

### Reglas de copy

- Español latinoamericano, tono cercano y claro, como el texto actual.
- Sin em dashes (—). Usa coma, punto o dos puntos. La prueba de contenido falla si aparece uno en `src/content.ts`.
- Sin palabras descartadas: no uses «facilitación con criterio», «facilitador(es)» ni «coaches» en el pie, /como-entrar, el test de deformación ni las audiencias. El pie dice «Interacciones con criterio».
- No cambies el correo de contacto (`djimenez@factos.com.co`), el LinkedIn de Dani ni el remitente de los correos (`hola@danijimenez.co`). Jamás uses villamartha.com.co en el sitio ni en correos.
- No cambies variables de entorno, claves ni dominios.
- No dejes campos vacíos ni borres secciones enteras de `src/content.ts`.
- No inventes datos, precios, fechas, testimonios ni cifras. Si falta un dato, déjalo fuera o pregúntale a Dani.
- No agregues números decorativos (01 a 04) ni puntajes visibles en el test de inglés: el usuario nunca ve calificaciones, solo el correo de Dani.

### Flujo obligatorio antes de publicar

1. `git pull` y trabaja desde `main` actualizado.
2. Haz el cambio de contenido.
3. Corre `bun run verify` (typecheck y todas las pruebas). Debe terminar en verde.
4. Corre `bun run build`. Debe terminar en verde.
5. Solo entonces haz commit y push (a `main` o en un PR, como hayan acordado Dani y David). GitHub Actions repite typecheck, pruebas y build en cada push y pull request.
6. Espera el deploy de Vercel en estado READY y revisa la página en vivo.

Si `verify` o `build` fallan, no hagas push. Arregla tu cambio de contenido. Si la falla no viene de tu cambio, avisa a David. Nunca borres ni desactives pruebas, ni uses `--no-verify`, ni cambies `package.json` o el CI para que pase.
