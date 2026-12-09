# Vamos de Nuevo · Web del grupo de teatro

Grupo de teatro de San Carlos de Bolívar (Buenos Aires). Sala: Biblioteca Cabrera, Falucho 780.
Next.js 16 (App Router) + Tailwind 4 + Supabase. Deploy en Vercel (teatro-donteijon.vercel.app).
Instagram: https://www.instagram.com/vamos_de_nuevo_grupodeteatro/ · Reservas: 2314-610010 (WhatsApp).

**Leé este archivo antes de proponer o hacer cambios. Las decisiones de abajo ya están tomadas: no las vuelvas a proponer.**

## Decisiones de diseño (NO volver a discutir)

- **Todo el sitio público es CLARO.** Fondo claro (`--background #fafaf9`), tarjetas blancas, acentos rojo (`--accent #c3262d`) y mostaza (`--accent-strong #e2a62b`) del logo.
- **Nada de fondos oscuros ni negros**: ni en el hero, ni en el header, ni en secciones enteras. El header es siempre claro, también en el inicio.
- **Nada de telón, bambalina, candilejas ni "clima de sala oscura"** como fondo o decoración. Ya se probó y se descartó porque oscurece toda la página.
- **Sin degradados negros sobre portadas o afiches.** Un overlay suave solo si hay texto encima de una foto y hace falta para leerlo.
- **Footer sin columna de navegación.** Solo nombre del grupo, una línea de descripción y contacto con íconos (reservas, Instagram, sala con mapa). Ya se sacó dos veces (commits a34d1dd y 46ef0c9).
- **No repetir información.** Si un dato ya aparece en la página (teléfono, dirección, fecha, nombre), no lo dupliques en otra sección o tarjeta.
- Títulos en Fraunces (serif) y texto en Inter.
- Las reservas son por WhatsApp con mensaje precargado (`lib/reservations.ts`, `lib/whatsapp.ts`).
- En celular, el diseño es compacto, sin scroll horizontal. Revisar siempre a 390px y a 1366px.

## Textos

- Español rioplatense (vos, reservá, mirá), siempre con tildes, también en el panel admin.
- Nunca mencionar La Plata: el grupo es de Bolívar.

## Forma de trabajo

- Un paso = un commit con un mensaje claro en español.
- Antes de cada commit correr `npm run typecheck`, `npm run lint` y `npm run build`.
- **No aplicar migraciones ni tocar la base de Supabase sin preguntar.** Dejar la migración escrita en `supabase/migrations` y avisar.
- No hacer push ni deploy sin que se pida.
- Las imágenes de `/public/images` son SVG provisorios. Después se reemplazan por fotos reales desde el admin.

## Registro de decisiones

Agregá acá cada decisión nueva, con la fecha.

- 2026-12-09 · Se rechazaron el hero y el header oscuros, el telón de fondo y la navegación en el footer. Se revierten (commits bdf2af8 y 03361a7).
- 2026-12-09 · Se mantienen: SEO de Bolívar, datos estructurados de eventos, botón flotante de WhatsApp, mapa en contacto, agregar al calendario y compartir, bloque de Instagram, fecha sin repetir en las funciones y la limpieza de los datos demo.
- 2026-12-09 · Campo `author` (autor / dramaturgia, opcional) en `works`: migración aplicada en Supabase y código publicado.
- 2026-12-09 · Hecha la reversión a claro: hero del inicio y header como en 58a538a, ficha de obra como tarjeta clara (afiche al costado) y footer como en 46ef0c9. Se conservan el espaciado más compacto del inicio (`.home-flow`) y el estado vacío claro del hero.
- 2026-12-09 · Tarjetas de función: el precio va en su propia línea; los íconos de calendario y compartir van en la fila del botón. Donde no entra "Reservar por WhatsApp", el botón visible dice "Reservar" con el ícono de WhatsApp ("por WhatsApp" queda para lectores de pantalla). Aceptado.
- 2026-12-09 · Tildes y voseo en todo el panel admin y en los mensajes de error y ayuda (Seleccioná, Ingresá, Revisá, Podés…).
- 2026-12-09 · /funciones: en celular el afiche es una miniatura al costado (5rem), no a todo el ancho. La fecha no se repite dentro de la tarjeta porque ya está en la etiqueta del día.
- 2026-12-09 · /funciones: la línea al lado de la etiqueta del día usa el color de borde del tema (`from-line`). La grilla del día es de 2 columnas solo si hay 2 funciones o más; con una, la tarjeta va sola con `max-w-2xl`.

## Estado actual (actualizar al cerrar cada sesión)

Última actualización: 2026-12-09, cierre del día.

- **Repo:** todo commiteado y publicado en origin/main. Typecheck, lint y `npm run build` completo pasan. /obras/disparate, /funciones y el inicio revisados a 390px y 1366px.
- **Paso 8 (campo `author` en `works`):** terminado. La migración `20261209200000_add_author_to_works.sql` está aplicada en Supabase y el código está publicado. El admin muestra "Autor / dramaturgia" entre Género y Dirección; la ficha lo muestra arriba de "Dirección" solo si está cargado.
- **Prueba manual pendiente (la hace Matías, requiere login):** en el admin, cargar "Guillermo Yanícola" como autor de DISPARATE, guardar y ver el bloque "Autor" en /obras/disparate. Al guardar, el admin revalida la ficha, así que debería verse enseguida.
- **Pendiente del dueño (reunión):** fotos reales y permisos, precios y medios de pago, capacidad de la sala, dominio y email, quién carga el contenido, autor y director de cada obra. Las preguntas están en el doc "Vamos de Nuevo · Web: preguntas, auditoría y propuestas" (claude.ai).
- **Para decidir con afiches reales:** en /obras/[slug] a 390px el afiche de arriba queda recortado (en DISPARATE corta el título dibujado). Opciones: mostrarlo entero en celular o alinear el recorte arriba. No se tocó.
- **Próximo trabajo posible sin el dueño:** mirar /funciones con un día que tenga 2 funciones (hoy no hay ninguno en los datos), para ver la grilla de 2 columnas.

## Notas de entorno

- **Supabase:** el proyecto es `uvxcajohnrhmjqgqmjby` ("teatro don teijon", org mativalu). No está en la cuenta del conector de Supabase de Claude; los cambios de base se hacen desde el SQL Editor del dashboard, y siempre preguntando antes.
- **Build:** `npm run build` necesita Google Fonts (Fraunces e Inter) y leer Supabase. En entornos sin esa red solo se pueden correr typecheck, lint y la compilación; el build completo va en la compu.
- **Revisar en local:** antes de `npm run build`, cerrá cualquier `next start` que siga andando. Si queda uno corriendo, la revalidación reescribe `.next` con el CSS viejo y parece que los cambios no se aplicaron.
- **Push:** se hace desde la compu (VS Code). El entorno remoto de Claude no puede pushear.
- **Fines de línea:** en Windows el working tree queda en CRLF. Si se commitea desde un entorno Linux, normalizar a LF antes (`sed -i 's/\r$//'`) o commitear desde VS Code; si no, el diff aparece como el archivo entero reescrito.
