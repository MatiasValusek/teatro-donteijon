-- 2026-12-09 · Contenido de las redes, revisado por Carlos Teijón
-- Fuente: supabase/data/borrador-contenido-redes.md
-- NO APLICADO. Correr desde el SQL Editor de Supabase en dos pasos:
--   Paso 1: seleccionar solo los SELECT y ejecutarlos, para ver el estado actual.
--   Paso 2: ejecutar el bloque begin/commit.
--
-- Qué hace:
--   · Carga o actualiza las 5 obras de 2026 (por slug) y despublica cualquier otra obra.
--   · Agrega la última función de EL LOCO Y LA CAMISA.
--   · Desactiva las funciones de prueba que dejó el seed (DISPARATE 12 y 13/12, LA NONA 17/12).
--   · Reemplaza la historia del grupo (Nosotros).
--   · Carga o actualiza las 6 novedades y despublica 3 viejas que se repiten o
--     hablan de una gira por escuelas.
-- No borra nada: lo que sale de la web queda despublicado o inactivo.
-- No toca imágenes de filas que ya existen (pueden tener fotos subidas desde el admin).
-- Fotos: nada de caras de chicos (taller infantil, funciones para escuelas).
--
-- Quedan afuera porque works no tiene columnas para eso: edad recomendada y
-- ficha técnica (técnica, sonido, edición de audio, producción).


-- =============================================================================
-- Paso 1 · Estado actual
-- =============================================================================

-- Columnas que tiene hoy works (para confirmar si existen age_rating / technical_sheet).
select column_name, data_type
from information_schema.columns
where table_schema = 'public' and table_name = 'works'
order by ordinal_position;

select slug, title, status, is_published, featured, sort_order, author, director,
       duration_minutes, genre, "cast", cover_image_url
from public.works
order by is_published desc, sort_order, slug;

select w.slug, f.id, f.starts_at at time zone 'America/Argentina/Buenos_Aires' as hora_local,
       f.venue_name, f.venue_address, f.ticket_price_text, f.is_active
from public.functions f
join public.works w on w.id = f.work_id
order by f.starts_at;

select slug, title, category, featured, is_published, published_at
from public.news_posts
order by published_at desc nulls last;

select id, history from public.group_info;


-- =============================================================================
-- Paso 2 · Carga
-- =============================================================================

begin;

-- 1. Obras de 2026 -------------------------------------------------------------
-- Si la obra ya existe (por slug) se actualizan los textos y datos, pero no el
-- género ni el afiche. Si no existe, se crea con un afiche provisorio.
insert into public.works (
  slug, title, short_description, full_description, genre, duration_minutes,
  status, author, director, "cast", cover_image_url, featured, is_published, sort_order
)
values
  (
    'disparate',
    'DISPARATE',
    'Una reflexión con humor sobre la incomunicación en un mundo lleno de palabras.',
    E'Diez actores cuentan la historia absurda de dos personas.\n\nEstrenó el 14 y el 15 de noviembre de 2026, con las dos funciones agotadas.',
    'Comedia absurda',
    50,
    'active',
    'Guillermo Yanícola',
    'Carlos Teijón',
    array['Paula Pisano', 'Judith Renna', 'Jorgelina Irrazabal', 'Analía Sosa', 'Diana Reguero',
          'Julieta Orlando', 'Marcela Marchetti', 'Jonathan Suárez', 'Fabián Torres', 'Alberto Grucci'],
    '/images/works/poster-disparate.svg',
    true, true, 1
  ),
  (
    'el-loco-y-la-camisa',
    'EL LOCO Y LA CAMISA',
    'Teatro argentino en la versión de Vamos de Nuevo, que se despide con una última función gratuita.',
    -- FALTA SINOPSIS: el borrador no trae una. Pedírsela a Carlos y actualizar.
    E'EL LOCO Y LA CAMISA llega a su última función en la Dirección de Cultura de Bolívar.',
    'Comedia dramática', -- no está en el borrador: confirmar con Carlos
    60,
    'active',
    'Nelson Valente',
    'Carlos Teijón',
    array['Carlos Teijón', 'María Vacareza', 'Marisol Inda', 'Andrés Solari', 'Charly Pacheco'],
    '/images/works/poster-el-loco-y-la-camisa.svg',
    false, true, 2
  ),
  (
    'que-quede-entre-nosotras',
    'QUE QUEDE ENTRE NOSOTRAS',
    'Comedia de chismes entre cinco amigas que, encuentro tras encuentro, deforman lo que se confiesan.',
    E'"En este pueblo, los chismes vuelan."\n\nUna producción del grupo de Montaje de Vamos de Nuevo. Estrenó el 8 de agosto de 2026 y tuvo funciones los domingos de agosto; la última fue a beneficio de la Biblioteca Cabrera.',
    'Comedia',
    33,
    'archive',
    'Duilio Lanzoni',
    'Carlos Teijón',
    array['Cecilia Tobio', 'Claudia Ane', 'Alejandra Arcella', 'Norma Borgonio', 'Araceli Alfonzo'],
    '/images/works/poster-que-quede-entre-nosotras.svg',
    false, true, 3
  ),
  (
    'xarivari',
    'XARIVARI',
    'Una historia de amistad y compañerismo, con canciones y humor, para ver en familia.',
    E'Se hizo en las vacaciones de invierno de 2026 en la Dirección de Cultura, con chocolate y torta incluidos. La despedida, gratuita, reunió a unas 200 personas.',
    'Teatro para las infancias',
    43,
    'archive',
    'Carlos Teijón',
    'Carlos Teijón',
    array['Marisol Inda', 'Cecilia Tobio', 'Hernán Creado', 'Andrés Solari', 'Charly Pacheco'],
    '/images/works/poster-xarivari.svg',
    false, true, 4
  ),
  (
    'la-nona',
    'LA NONA',
    'Una abuela de 100 años que no para de comer lleva a su familia a la ruina.',
    E'Con esta abuela, Cossa construye una metáfora del país.\n\nTuvo 14 funciones en la sala, funciones gratuitas para colegios y una gira por el Festival 30 años de Cearte (Teatro Español, Trenque Lauquen) y Lo de Óscar (Pehuajó).',
    'Grotesco criollo',
    120,
    'archive',
    'Roberto "Tito" Cossa',
    'Carlos Teijón',
    array['Hernán Creado (Nona)', 'Charly Pacheco (Chicho)', 'Carlos Teijón (Carmelo)', 'Marisol Inda (María)',
          'Celina Morales (Martita)', 'María Inés Legorburu (Anyula)', 'Juan Manuel Cánepa (Don Francisco)'],
    '/images/works/poster-la-nona.svg',
    false, true, 5
  )
on conflict ((lower(slug))) do update
set
  title = excluded.title,
  short_description = excluded.short_description,
  full_description = excluded.full_description,
  duration_minutes = excluded.duration_minutes,
  status = excluded.status,
  author = excluded.author,
  director = excluded.director,
  "cast" = excluded."cast",
  featured = excluded.featured,
  is_published = excluded.is_published,
  sort_order = excluded.sort_order;

-- Solo se publican obras de 2026.
update public.works
set is_published = false
where is_published = true
  and lower(slug) not in ('disparate', 'el-loco-y-la-camisa', 'que-quede-entre-nosotras', 'xarivari', 'la-nona');

-- 2. Funciones -----------------------------------------------------------------
-- Última función de EL LOCO Y LA CAMISA (entrada libre, según el borrador).
insert into public.functions (
  work_id, starts_at, venue_name, venue_address, reservation_url, ticket_price_text, is_active
)
select w.id, '2026-12-12 21:00-03'::timestamptz, 'Dirección de Cultura', 'Güemes 35, Bolívar',
       null, 'Entrada libre y gratuita', true
from public.works w
where lower(w.slug) = 'el-loco-y-la-camisa'
  and not exists (
    select 1 from public.functions f
    where f.work_id = w.id and f.starts_at = '2026-12-12 21:00-03'::timestamptz
  );

-- Fechas de prueba del seed 0003: no son reales.
update public.functions f
set is_active = false
from public.works w
where w.id = f.work_id
  and f.is_active = true
  and (
    (lower(w.slug) = 'disparate' and f.starts_at in ('2026-12-12 21:00-03'::timestamptz, '2026-12-13 21:00-03'::timestamptz))
    or (lower(w.slug) = 'la-nona' and f.starts_at = '2026-12-17 09:00-03'::timestamptz)
  );

-- 3. Historia del grupo (Nosotros) ---------------------------------------------
update public.group_info
set history = array[
  'Vamos de Nuevo es un grupo de teatro independiente de Bolívar, provincia de Buenos Aires, fundado el 1 de marzo de 2019. Sus integrantes hacen teatro desde hace muchos años y se juntaron para tener un espacio propio.',
  'La sede y la sala del grupo están en la Biblioteca Alcira Cabrera, Falucho 780. Ahí estrenan obras propias, dan talleres de formación para grandes y chicos, y reciben a elencos de otras ciudades, como Arlequino de Carlos Casares o el unipersonal Monólogos heroicos de Rodrigo Casavalle.',
  'En la pandemia siguieron trabajando con Enpandemiados, una serie de diez episodios grabados. Desde entonces pusieron en escena autores argentinos como Roberto Cossa, Jacobo Langsner, Claudio Tolcachir y Nelson Valente, además de textos de Carlos Teijón.',
  '2026 fue su año más intenso: cuatro estrenos, La Nona de gira por Trenque Lauquen y Pehuajó, y funciones gratuitas para que cientos de estudiantes vieran teatro por primera vez.'
]::text[]
where id = '3183a1a8-0e33-4033-bf81-3f8a9bf64bdb';

-- 4. Novedades -----------------------------------------------------------------
-- Las que ya existen (mismo slug) actualizan textos, categoría y fecha, no la portada.
insert into public.news_posts (
  slug, title, excerpt, content, cover_image_url, category, featured, is_published, published_at
)
values
  (
    'cierre-del-taller-infantil',
    'Cierre del taller infantil a sala llena',
    'Los chicos del taller presentaron dos obras en dos funciones agotadas.',
    E'Los chicos del taller infantil, a cargo de Marisol Inda, cerraron el año con "Las cuatro estaciones", de Adela Basch, y "Alicia y las cuatro reinas", de Carlos Teijón.\n\nLas dos funciones fueron a sala llena.',
    '/images/news/news-cover-taller-presencia.svg', -- sin fotos de chicos
    'taller', false, true, '2026-12-07 12:00-03'
  ),
  (
    'disparate-agoto-sus-primeras-funciones',
    'DISPARATE estrenó con entradas agotadas',
    'El cuarto estreno del año agotó sus dos primeras funciones. Pronto, nuevas fechas.',
    E'DISPARATE, de Guillermo Yanícola, es el cuarto estreno del año de Vamos de Nuevo. Las funciones del 14 y el 15 de noviembre tuvieron las entradas agotadas.\n\nMuy pronto anunciamos nuevas fechas.',
    '/images/news/news-cover-estreno-aplauso.svg',
    'estreno', true, true, '2026-11-14 12:00-03'
  ),
  (
    'la-nona-funcion-gratuita-para-escuelas',
    'Más de cien jóvenes vieron LA NONA',
    'Para muchos fue su primera obra de teatro.',
    E'Hicimos una función gratuita de LA NONA para colegios en la sala Duilio Lanzoni, cedida por el grupo Artecon.\n\nLa vieron más de cien jóvenes y, para muchos, fue su primera obra de teatro.',
    '/images/news/news-cover-ensayo-abierto.svg', -- sin fotos de chicos
    'anuncio', false, true, '2026-11-05 12:00-03'
  ),
  (
    'la-nona-salio-de-gira',
    'LA NONA salió de gira',
    'Dos funciones en dos ciudades: Trenque Lauquen y Pehuajó.',
    E'LA NONA se presentó en el Festival 30 años de Cearte, en el Teatro Español de Trenque Lauquen, y al día siguiente en Lo de Óscar, en Pehuajó.',
    '/images/news/news-cover-festival-transito.svg',
    'festival', false, true, '2026-10-10 12:00-03'
  ),
  (
    'que-quede-entre-nosotras-se-despide',
    'QUE QUEDE ENTRE NOSOTRAS se despidió a sala llena',
    'La última función fue a total beneficio de la Biblioteca Cabrera.',
    E'QUE QUEDE ENTRE NOSOTRAS cerró sus funciones de agosto con la sala llena.\n\nLa recaudación de la última función fue para la Biblioteca Cabrera, la casa del grupo.',
    '/images/news/news-cover-anuncio-fecha.svg',
    'anuncio', false, true, '2026-08-30 12:00-03'
  ),
  (
    'xarivari-cerro-con-200-personas',
    'XARIVARI cerró con 200 personas',
    'La despedida, gratuita, llenó la Dirección de Cultura.',
    E'La última función de XARIVARI fue gratuita y reunió a unas 200 personas en la Dirección de Cultura.\n\nGracias a la Municipalidad y a los más de 20 colaboradores que estuvieron en cada función.',
    '/images/news/news-cover-prensa-radio.svg',
    'anuncio', false, true, '2026-07-31 12:00-03'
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

-- Se repiten con las de arriba, o hablan de una gira por escuelas (el grupo no va a los colegios).
update public.news_posts
set is_published = false, featured = false
where lower(slug) in (
  'llega-disparate-cuarto-estreno-del-ano',
  'la-nona-se-muda-a-artecon',
  'la-nona-de-gira-por-las-escuelas'
);

commit;

-- Para verificar después: volver a correr los SELECT del paso 1.
