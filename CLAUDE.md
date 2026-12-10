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

- 2026-12-09 · Respuestas de Carlos Teijón (responsable del sitio): dominio vamosdenuevoteatro.com.ar, email vamosdenuevogrupoteatral@gmail.com, nombre oficial "Vamos de Nuevo Grupo de Teatro". La sala es del grupo, dentro de la Biblioteca Cabrera: 60 butacas, ubicación libre, accesible para silla de ruedas y cochecito, baño no accesible, aire y calefacción. Reservas al 2314-610010 o por redes; pago adelantado por transferencia o en boletería. Escuelas: con costo según la obra, gratis si la institución no tiene recursos. Detalle en el doc "Vamos de Nuevo · Web: preguntas, auditoría y propuestas".
- 2026-12-09 · Nombre: "Vamos de Nuevo" en header, títulos y SEO; "Vamos de Nuevo Grupo de Teatro" en footer, copyright y datos estructurados. El header muestra las máscaras del logo y "Grupo de teatro" abajo del nombre.
- 2026-12-09 · Logo en `public/brand` (logo.svg completo, logo-mascaras.svg solo máscaras). Ícono, apple-icon e imágenes para redes son claras, con el logo (`lib/seo/image-response.tsx` lee los SVG con `readFile`).
- 2026-12-09 · /contacto: sección "Antes de venir" (`components/contact/visit-info.tsx`) con la info de la sala; temas: Escuelas, Uso de la sala, Sumarte. Facebook y YouTube aparecen en footer y contacto en cuanto se completen `facebookUrl` y `youtubeUrl` en `data/site.ts`.
- 2026-12-09 · /contacto: los datos sin espacios de las tarjetas (email, usuario de Instagram) cortan con `overflow-wrap: anywhere` (el email, después de la "@") y la tarjeta lleva `min-w-0`, para que a 390px la grilla no se ensanche y el contenedor no recorte las tarjetas (`components/contact/contact-item.tsx`, commit 1b62bff).
- 2026-12-09 · Apertura de sala: entre 5 y 10 minutos antes de cada función. Pago por transferencia (los datos se pasan por WhatsApp al reservar) o en boletería el día de la función; las reservas sin pagar no tienen límite.
- 2026-12-09 · Escuelas: las escuelas vienen a la sala; el grupo no va a los colegios. No hay material para docentes.
- 2026-12-09 · Uso de la sala: las condiciones se acuerdan caso por caso con cada grupo; se puede nombrar a Artecon.
- 2026-12-09 · Fotos: los integrantes dieron permiso; en funciones para escuelas, nada de caras de chicos. No hace falta poner crédito.
- 2026-12-09 · El contenido y los datos de cada obra se sacan de las redes (Instagram, Facebook, YouTube) y Carlos los revisa antes de publicar.
- 2026-12-09 · Dominio vamosdenuevoteatro.com.ar: se registra junto con Carlos.
- 2026-12-09 · Lista de reservados: Carlos carga las reservas en el panel admin.
- 2026-12-09 · Footer: "Sala" y "Email" ocupan las dos columnas; a 1366px quedan Reservas | Instagram, Facebook | YouTube, Sala, Email.
- 2026-12-09 · Links de Facebook y YouTube cargados en `data/site.ts`; aparecen en footer, /contacto y `sameAs` de los datos estructurados.
- 2026-12-09 · Reglas de Carlos para el contenido: **solo se publican obras de 2026** (las anteriores no van); **entradas a $15.000, sin descuentos**; **único teléfono de reservas: 2314-610010** (no poner otros números).
- 2026-12-09 · Obras: edad recomendada (`age_rating`, texto libre) como etiqueta en el encabezado de la ficha, junto a la duración; ficha técnica (`technical_sheet`, un rol por renglón: "Luces: Nombre") en el bloque "Ficha técnica". Las dos se editan en el admin de obras.
- 2026-12-09 · Cargas de contenido: no se hacen a mano desde el admin. Claude las prepara como SQL en `supabase/data/` (primero un SELECT para ver el estado actual, después los UPDATE en `begin`/`commit`, siempre con WHERE por slug o id) y Matías las corre en el SQL Editor de Supabase. Claude no las aplica.

- 2026-12-09 · Galerías de fotos (obras y grupo): se cargan desde el admin con un solo gestor (`components/admin/media/gallery-manager.tsx`, acciones en `lib/actions/gallery.ts`): en cada obra y en "Grupo" (para /nosotros). Usan las tablas `work_gallery` (ya existe en la base) y `group_gallery`: esta estaba en la migración inicial pero no existe en producción, así que se escribió `20261209230000_create_group_gallery.sql` (sin aplicar; la corre Matías en el SQL Editor). Mientras no exista, /nosotros no muestra la galería y no tira error. En la web se ven con la misma grilla y visor claro (`components/ui/photo-gallery.tsx`), sin degradados oscuros; si no hay fotos, la sección no aparece. El afiche de cartelera no cambia. `getGroupGallery` antes devolvía siempre vacío; ahora lee la base.

## Estado actual (actualizar al cerrar cada sesión)

Última actualización: 2026-12-09, 23:30 (cierre).

- **Repo:** todo subido a origin/main hasta 7c5930b (galerías de fotos en obras y grupo, f4144b2; admin tolerante si falla la galería, 7c5930b) y deploy en Vercel hecho. `supabase/data/borrador-contenido-redes.md` queda fuera del repo a propósito (no commitearlo).
- **Fotos cargadas (2026-12-09, desde Instagram):** 5 por obra en DISPARATE, LA NONA (función para escuelas: solo fotos sin caras de chicos), QUE QUEDE ENTRE NOSOTRAS y XARIVARI. Todas con descripción genérica "Escena de <obra>". EL LOCO Y LA CAMISA no tiene fotos (en Instagram solo está el afiche). En DISPARATE las 2 primeras son selfies del elenco: conviene reordenar. Revisado en la compu (1366px): grilla y visor andan; falta mirarlo a 390px. Carlos todavía no las revisó.
- **Pendiente de Matías · SQL de `group_gallery`:** correr `supabase/migrations/20261209230000_create_group_gallery.sql` en el SQL Editor. Hasta entonces /nosotros no tiene galería y /admin/grupo muestra la galería vacía.
- **Pedido de fotos a Carlos (mandado por WhatsApp):** fotos individuales de integrantes, EL LOCO Y LA CAMISA, DISPARATE en escena, grupo (ensayos, giras), sala (vacía, entrada, acceso) y afiches originales. Pedidas como documento o por Drive. Cuando lleguen, se suben desde el admin.
- **Base al día (hecho y verificado en producción):** Matías aplicó en Supabase la migración `20261209210000_add_age_and_technical_sheet_to_works.sql`, `supabase/data/20261209_contenido_redes_2026.sql` y `supabase/data/20261209_edad_y_tecnica_obras.sql`. Antes ya estaba `20261209_escuelas_vienen_a_la_sala.sql`.
- **Revisado en producción a 390px y 1366px (sin scroll horizontal ni imágenes rotas):**
  - /obras muestra las 5 obras de 2026: DISPARATE y EL LOCO Y LA CAMISA en cartel; QUE QUEDE ENTRE NOSOTRAS, XARIVARI y LA NONA en archivo.
  - Las 5 fichas tienen autor, dirección, elenco corregido, etiqueta de edad y ficha técnica.
  - Funciones: DISPARATE 12 y 13/12, EL LOCO 12/12 en la Dirección de Cultura (entrada libre) y LA NONA 17/12 para escuelas.
  - /nosotros tiene la historia nueva (4 párrafos).
  - /novedades tiene las 6 novedades del borrador. XARIVARI usa el slug existente `xarivari-se-despidio-con-200-personas` y no quedó duplicada.
- **Próximo paso 1 · Lista de reservados:** la propuesta de diseño ya está hecha: tabla `reservations` nueva (función, nombre, teléfono opcional, lugares, pagó, nota) con RLS solo para usuarios logueados, panel por función con lugares contra 60 y una vista para imprimir. **Espera la aprobación de Matías.** Cuando la apruebe: borrar la migración vieja `20260312230000_add_reservations_and_contact_messages.sql` (nunca se aplicó), escribir la nueva sin aplicarla y borrar el formulario público de reservas.
- **Pendientes de contenido (consultar con Carlos):**
  - Sinopsis y género de EL LOCO Y LA CAMISA. Hoy tiene un texto corto provisorio y "Comedia dramática".
  - LA NONA dice "Inconveniente para menores" y está en "Archivo", pero tiene la función para escuelas del 17/12.
  - El 12/12 a las 21:00 Carlos figura en las luces de DISPARATE y en el elenco de EL LOCO, en dos lugares a la vez.
  - /novedades tiene 3 notas viejas que no están en el borrador ("Estreno: QUE QUEDE ENTRE NOSOTRAS", "XARIVARI: estreno con localidades agotadas", "LA NONA: función 14 y despedida"). Decidir si quedan.
  - DISPARATE: "Edición de audio: Gerónimo Teijón" y "Producción" quedaron fuera de la ficha técnica, porque la técnica final del borrador reemplaza a la anterior.
- **Para revisar:** /nosotros nombra "Biblioteca Cabrera, Falucho 780" en la historia y otra vez en el bloque "Nuestra sala" (dato repetido).
- **Para decidir con afiches reales:** en /obras/[slug] a 390px el afiche de arriba queda recortado.

## Notas de entorno

- **Supabase:** el proyecto es `uvxcajohnrhmjqgqmjby` ("teatro don teijon", org mativalu). No está en la cuenta del conector de Supabase de Claude; los cambios de base se hacen desde el SQL Editor del dashboard, y siempre preguntando antes.
- **Build:** `npm run build` necesita Google Fonts (Fraunces e Inter) y leer Supabase. En entornos sin esa red solo se pueden correr typecheck, lint y la compilación; el build completo va en la compu.
- **Revisar en local:** antes de `npm run build`, cerrá cualquier `next start` que siga andando (en Windows, TaskStop de Claude no mata el proceso hijo de node: buscar el PID con `netstat -ano` y cerrarlo con `taskkill //PID`). Si queda uno corriendo, la revalidación reescribe `.next` con el CSS viejo y parece que los cambios no se aplicaron.
- **Push:** se hace desde la compu (VS Code). El entorno remoto de Claude no puede pushear.
- **Shell de Claude en la compu:** typecheck, lint y `npm run build` andan (probado el 2026-12-09); `next start` se puede levantar en segundo plano y revisar con Playwright. Para ver la web, Claude copia el proyecto (sin `.env.local`) a su entorno en la nube y la levanta ahí. Commitear con `git -c user.name="Matias" -c user.email="matiasvalusek@gmail.com" commit`.
- **Fines de línea:** en Windows el working tree queda en CRLF. Si se commitea desde un entorno Linux, normalizar a LF antes (`sed -i 's/\r$//'`) o commitear desde VS Code; si no, el diff aparece como el archivo entero reescrito.
