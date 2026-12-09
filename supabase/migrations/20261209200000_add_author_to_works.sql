-- Autor / dramaturgia de la obra (opcional). Hasta ahora solo existía "director".
alter table public.works add column if not exists author text;

comment on column public.works.author is 'Autor o dramaturgia de la obra (opcional).';
