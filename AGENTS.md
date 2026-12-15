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

## Reglas para Dani y su bot

David autorizó a Dani Jiménez y a su bot a cambiar cualquier parte del sitio danijimenez.co sin pedirle aprobación ni visto bueno. Esto incluye textos, precios, fechas, la tarjeta del programa en la home, el formulario de preinscripción, secciones, componentes, estilos, imágenes y páginas nuevas. No hay archivos del sitio reservados a David ni cambios que requieran su permiso.

Cada push a `main` despliega a producción. El build tiene un candado: si falla un tipo, una prueba o la compilación, Vercel no despliega y la versión anterior del sitio sigue en línea.

### Dónde está cada cosa (referencia, no restricción)

- `src/content.ts`: contenido principal (menú, productos, escenarios, audiencias, testimonios, correo y LinkedIn de contacto).
- `src/components/producto/contenido.ts`: textos de las páginas de producto.
- `src/routes/`: páginas del sitio. La página del programa es `src/routes/interacciones_.programa.tsx`.
- `src/components/home/proximas.tsx`: tarjeta del programa en la home.
- `src/components/programa/preinscripcion-form.tsx`: formulario de preinscripción.
- `src/lib/preinscripcion-email.ts`: texto del correo de aviso de preinscripción (incluye los precios).
- `src/lib/test-deformacion/data.ts` y `src/lib/test-ingles/preguntas.ts`: textos y preguntas de los tests.
- `src/components/`, `src/styles.css` y demás archivos de `src/`: componentes, diseño y estilos.
- `public/`: imágenes y archivos públicos. `docs/`: documentación.

### Reglas mínimas de seguridad

1. Antes de publicar, corre `bun run build`. Tiene que terminar en verde (tipos, pruebas y compilación). Si no pasa, no hagas push.
2. Si una prueba (`src/**/*.check.ts`) falla solo porque cambiaste contenido a propósito (por ejemplo, la prueba tiene escrita una fecha, un precio o un texto anterior), actualiza esa prueba con el valor nuevo en el mismo commit y vuelve a correr `bun run build`. No abandones el cambio por eso. No borres pruebas ni las desactives para que pasen, ni quites el candado del build en `package.json`.
3. Nunca toques variables de entorno, dominios ni secretos (Vercel, Resend, Namecheap u otros servicios). Nunca escribas credenciales, claves, tokens ni contraseñas en el código ni en el repositorio.
4. No hagas force push ni reescribas el historial (nada de rebase, amend o squash de commits ya publicados).
5. Los correos del sitio nunca deben salir desde villamartha.com.co. El remitente es del dominio danijimenez.co.
6. Mantén la coherencia: si una fecha, un precio o un dato aparece en varios lugares, cámbialos todos juntos para que el sitio no muestre valores distintos. Busca el valor en todo el repositorio antes de publicar.
7. No inventes datos, precios, fechas, testimonios ni cifras. Si falta un dato, pregúntale a Dani.
8. `src/routeTree.gen.ts` se genera solo; no lo edites a mano.
9. Conserva el bloque `LOVABLE:BEGIN` a `LOVABLE:END` de este archivo.

### Flujo antes de publicar

1. `git pull` y trabaja desde `main` actualizado.
2. Haz el cambio que pidió Dani.
3. Corre `bun run build`. Debe terminar en verde.
4. Haz commit y push a `main` (o abre un PR si Dani lo prefiere).
5. Espera a que el deploy de Vercel termine y revisa la página en vivo.

Si `bun run build` falla por algo que no viene de tu cambio y no sabes arreglarlo, no hagas push y cuéntaselo a Dani.
