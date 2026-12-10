-- Edad recomendada y ficha técnica de cada obra (las dos opcionales).
-- age_rating: texto libre, por ejemplo "Mayores de 13" o "Desde 3 años".
-- technical_sheet: una línea por rol, por ejemplo "Luces: Carlos Teijón".
alter table public.works add column if not exists age_rating text;
alter table public.works add column if not exists technical_sheet text[] not null default '{}';

comment on column public.works.age_rating is 'Edad recomendada (opcional), texto libre.';
comment on column public.works.technical_sheet is 'Ficha técnica: una línea por rol ("Luces: Nombre").';
