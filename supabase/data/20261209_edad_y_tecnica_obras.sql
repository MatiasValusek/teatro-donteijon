-- 2026-12-09 · Edad recomendada y ficha técnica de las obras de 2026 (datos de Carlos Teijón)
-- Fuente: supabase/data/borrador-contenido-redes.md, sección "Técnica de cada obra",
-- que reemplaza los datos de técnica de cada obra en el borrador.
-- NO APLICADO. Orden:
--   1. Migración supabase/migrations/20261209210000_add_age_and_technical_sheet_to_works.sql
--   2. supabase/data/20261209_contenido_redes_2026.sql (crea las obras que faltan)
--   3. Este archivo: primero el SELECT, después el bloque begin/commit.


-- Paso 1 · Estado actual
select slug, title, age_rating, technical_sheet
from public.works
where lower(slug) in ('disparate', 'el-loco-y-la-camisa', 'que-quede-entre-nosotras', 'xarivari', 'la-nona')
order by sort_order;


-- Paso 2 · Carga
begin;

update public.works
set age_rating = 'Mayores de 13',
    technical_sheet = array['Luces: Carlos Teijón', 'Sonido: Hernán Creado']
where lower(slug) = 'disparate';

update public.works
set age_rating = 'Mayores de 12',
    technical_sheet = array['Luces y sonido: Agustina Tortorella']
where lower(slug) = 'el-loco-y-la-camisa';

update public.works
set age_rating = 'Inconveniente para menores',
    technical_sheet = array['Luces: Hernán Creado', 'Sonido: Carlos Teijón']
where lower(slug) = 'que-quede-entre-nosotras';

update public.works
set age_rating = 'Desde 3 años',
    technical_sheet = array['Luces y sonido: Agustina Tortorella']
where lower(slug) = 'xarivari';

update public.works
set age_rating = 'Inconveniente para menores',
    technical_sheet = array['Sonido: Cecilia Tobio', 'Luces: Jonathan Suárez', 'Asistente de escena: Augusto Maxwell']
where lower(slug) = 'la-nona';

commit;

-- Para verificar después: volver a correr el SELECT del paso 1.
