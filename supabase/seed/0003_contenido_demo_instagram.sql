-- =============================================================================
-- Contenido de presentacion para Vamos de Nuevo (tomado del Instagram del grupo,
-- @vamos_de_nuevo_grupodeteatro, publicaciones de noviembre 2026).
--
-- Como usarlo: Supabase > SQL Editor > pegar todo > Run.
-- Es idempotente: se puede correr mas de una vez sin duplicar datos.
--
-- Que hace:
--   1. Actualiza los datos del grupo (ciudad, telefono, Instagram, textos).
--   2. Despublica las obras/novedades ficticias del seed inicial y oculta los
--      integrantes ficticios (no borra nada).
--   3. Carga DISPARATE y LA NONA con sus funciones, y 4 novedades.
--
-- OJO: las funciones marcadas "FECHA DE PRUEBA" no son reales. Estan para que
-- la cartelera no aparezca vacia en la presentacion. Editarlas o borrarlas
-- desde /admin/funciones antes de difundir el sitio.
-- =============================================================================

begin;

-- 1. Datos del grupo -----------------------------------------------------------
update public.group_info
set
  subtitle = 'Grupo de teatro de San Carlos de Bolívar. Estrenamos, recibimos a las escuelas en nuestra sala y volvemos a escena, una y otra vez.',
  history = array[
    'Vamos de Nuevo es un grupo de teatro de Bolívar que ensaya y hace funciones en su propia sala, en la Biblioteca Cabrera (Falucho 780).',
    'En 2026 el grupo llevó adelante cuatro estrenos, entre ellos DISPARATE, de Guillermo Yanícola, que agotó sus dos primeras funciones.',
    'Además de la temporada en sala, el grupo hace funciones gratuitas para escuelas: con LA NONA, más de un centenar de jóvenes vivieron su primer encuentro con una obra de teatro.'
  ]::text[],
  manifesto = array[
    'Hacemos teatro para encontrarnos: arriba del escenario, entre los que lo hacemos, y abajo, con el público.',
    'Creemos en el teatro cerca de la gente, en una sala del barrio abierta a toda la ciudad y a sus escuelas.',
    'Trabajamos en red con otros grupos de la ciudad, porque el teatro independiente se sostiene entre todos.'
  ]::text[],
  highlighted_quote = 'Cada función es una excusa para volver a encontrarnos.',
  instagram_url = 'https://www.instagram.com/vamos_de_nuevo_grupodeteatro/',
  phone = '2314-610010',
  city = 'San Carlos de Bolívar, Buenos Aires';

-- 2. Ocultar contenido ficticio del seed inicial --------------------------------
update public.works
set is_published = false
where lower(slug) in ('lo-que-queda-del-aplauso', 'manual-para-volver-a-escena');

update public.news_posts
set is_published = false
where lower(slug) in (
  'lo-que-queda-del-aplauso-abre-la-temporada-2026',
  'abre-el-taller-cuerpo-ritmo-y-presencia'
);

update public.members
set is_active = false
where name in ('Camila Soria', 'Julian Rivas', 'Lucia Ferreyra');

-- 3a. Obras --------------------------------------------------------------------
insert into public.works (
  slug, title, short_description, full_description, genre, duration_minutes,
  status, director, "cast", cover_image_url, featured, is_published, sort_order
)
values
  (
    'disparate',
    'DISPARATE',
    'Una comedia absurda sobre la incomunicación, aun hablando todo el tiempo. Diez actores para una historia de dos.',
    E'DISPARATE, de Guillermo Yanícola, es una reflexión sobre la incomunicación a pesar del uso permanente de la palabra. ¿O será justamente por culpa de las palabras?\n\nCon humor, diez actores llevan adelante esta absurda historia de dos. Es el cuarto estreno del año de Vamos de Nuevo y agotó las entradas de sus dos primeras funciones.',
    'Comedia absurda',
    60, -- DURACION ESTIMADA: confirmar con el grupo
    'active',
    'Vamos de Nuevo',
    '{}'::text[],
    '/images/works/poster-disparate.svg',
    true,
    true,
    1
  ),
  (
    'la-nona',
    'LA NONA',
    'El clásico grotesco de Roberto "Tito" Cossa, en funciones gratuitas para escuelas.',
    E'LA NONA, de Roberto Cossa, es uno de los grandes clásicos del teatro argentino: una familia que se desarma frente a una abuela que lo devora todo.\n\nVamos de Nuevo la hace en funciones gratuitas para escuelas de Bolívar. Para muchos de los chicos y chicas que la vieron fue su primer encuentro con una obra de teatro.',
    'Grotesco criollo',
    75, -- DURACION ESTIMADA: confirmar con el grupo
    'active',
    'Vamos de Nuevo',
    '{}'::text[],
    '/images/works/poster-la-nona.svg',
    false,
    true,
    2
  )
on conflict ((lower(slug))) do update
set
  title = excluded.title,
  short_description = excluded.short_description,
  full_description = excluded.full_description,
  genre = excluded.genre,
  status = excluded.status,
  is_published = excluded.is_published,
  featured = excluded.featured,
  sort_order = excluded.sort_order,
  cover_image_url = excluded.cover_image_url;

-- 3b. Funciones ----------------------------------------------------------------
insert into public.functions (
  work_id, starts_at, venue_name, venue_address, reservation_url, ticket_price_text, is_active
)
select w.id, seed.starts_at::timestamptz, seed.venue_name, seed.venue_address, null, seed.price, true
from (
  values
    -- Funciones reales (ya pasaron, quedan como historial)
    ('disparate', '2026-11-14 21:00-03', 'Biblioteca Cabrera', 'Falucho 780, Bolívar', 'Entrada general $15.000'),
    ('disparate', '2026-11-15 21:00-03', 'Biblioteca Cabrera', 'Falucho 780, Bolívar', 'Entrada general $15.000'),
    ('la-nona',   '2026-11-05 09:00-03', 'Sala Duilio Lanzoni (Artecon)', 'Bolívar', 'Función gratuita para escuelas'),
    -- FECHAS DE PRUEBA para la presentacion: editar o borrar antes de difundir
    ('disparate', '2026-12-12 21:00-03', 'Biblioteca Cabrera', 'Falucho 780, Bolívar', 'Entrada general $15.000'),
    ('disparate', '2026-12-13 21:00-03', 'Biblioteca Cabrera', 'Falucho 780, Bolívar', 'Entrada general $15.000'),
    ('la-nona',   '2026-12-17 09:00-03', 'Biblioteca Cabrera', 'Falucho 780, Bolívar', 'Función gratuita para escuelas')
) as seed(work_slug, starts_at, venue_name, venue_address, price)
join public.works w on lower(w.slug) = lower(seed.work_slug)
where not exists (
  select 1 from public.functions f
  where f.work_id = w.id and f.starts_at = seed.starts_at::timestamptz
);

-- 3c. Novedades ----------------------------------------------------------------
insert into public.news_posts (
  slug, title, excerpt, content, cover_image_url, category, featured, is_published, published_at
)
values
  (
    'disparate-agoto-sus-primeras-funciones',
    '¡Entradas agotadas para DISPARATE!',
    'Gracias a todos por llenar la sala en las dos primeras funciones. Muy pronto, nuevas fechas.',
    E'¡Gracias a todos por llenar la sala! Las dos primeras funciones de DISPARATE, el sábado 14 y el domingo 15 de noviembre, tuvieron las entradas agotadas.\n\nEstamos preparando nuevas fechas en la Biblioteca Cabrera. Seguinos en Instagram para enterarte apenas las anunciemos, y reservá al 2314-610010.',
    '/images/news/news-cover-estreno-aplauso.svg',
    'anuncio', true, true, '2026-11-13 12:00-03'
  ),
  (
    'llega-disparate-cuarto-estreno-del-ano',
    'Llega DISPARATE, nuestro cuarto estreno del año',
    'La obra de Guillermo Yanícola se estrena el sábado 14 y domingo 15 de noviembre en la Biblioteca Cabrera.',
    E'El sábado 14 y el domingo 15 de noviembre son las dos primeras funciones de DISPARATE, de Guillermo Yanícola.\n\nUna reflexión sobre la incomunicación a pesar del uso permanente de la palabra. ¿O será por culpa de las palabras? Con humor, diez actores llevan adelante esta absurda historia de dos.\n\nEs el cuarto estreno de este año en Vamos de Nuevo. Entrada general $15.000. Reservas al 2314-610010. Biblioteca Cabrera, Falucho 780.',
    '/images/news/news-cover-anuncio-fecha.svg',
    'estreno', false, true, '2026-11-01 12:00-03'
  ),
  (
    'la-nona-funcion-gratuita-para-escuelas',
    'LA NONA, para más de cien estudiantes',
    'Una función inolvidable y gratuita: para la mayoría de los chicos fue su primer encuentro con el teatro.',
    E'Hicimos una función de LA NONA para más de un centenar de jóvenes, y para la gran mayoría fue su primer encuentro con una obra de teatro. ¡Estamos felices de haber podido concretar esta fecha!\n\nGracias a todos los compañeros que forman parte de esta producción por sumarse a estas funciones gratuitas, y a los colegas del grupo Artecon por prestarnos su sala.\n\nVamos de Nuevo sigue con más teatro en este año cargado de estrenos.',
    '/images/news/news-cover-ensayo-abierto.svg',
    'anuncio', false, true, '2026-11-05 12:00-03'
  ),
  (
    'la-nona-se-muda-a-artecon',
    'LA NONA se muda a Artecon',
    'Para responder a la demanda de los colegios, sumamos una función gratuita en la sala Duilio Lanzoni.',
    E'Para poder responder a la demanda de los colegios, sumamos una nueva función gratuita de LA NONA el jueves a las 9 de la mañana.\n\nComo nuestra sala nos quedaba chica, los compañeros del grupo Artecon nos recibieron en la sala Duilio Lanzoni. ¡Gracias, Artecon! Es hermoso saber que podemos contar con ustedes.',
    '/images/news/news-cover-festival-transito.svg',
    'anuncio', false, true, '2026-11-03 12:00-03'
  )
on conflict ((lower(slug))) do update
set
  title = excluded.title,
  excerpt = excluded.excerpt,
  content = excluded.content,
  category = excluded.category,
  featured = excluded.featured,
  is_published = excluded.is_published,
  published_at = excluded.published_at;

commit;
