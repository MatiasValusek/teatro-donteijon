-- 2026-12-09 · "sala en la Biblioteca Cabrera" en lugar de "sala de la Biblioteca Cabrera".
-- La sala es del grupo y queda dentro de la biblioteca.
-- PENDIENTE: correr en el SQL Editor de Supabase (Claude no lo aplica).

-- 1) Ver dónde aparece hoy.
select 'works' as tabla, slug as fila, 'short_description' as campo from public.works where short_description ilike '%sala de la Biblioteca Cabrera%'
union all
select 'works', slug, 'full_description' from public.works where full_description ilike '%sala de la Biblioteca Cabrera%'
union all
select 'works', slug, 'artistic_text' from public.works where artistic_text ilike '%sala de la Biblioteca Cabrera%'
union all
select 'news_posts', slug, 'excerpt' from public.news_posts where excerpt ilike '%sala de la Biblioteca Cabrera%'
union all
select 'news_posts', slug, 'content' from public.news_posts where content ilike '%sala de la Biblioteca Cabrera%'
union all
select 'group_info', id::text, 'subtitle / history / manifesto / quote' from public.group_info
where subtitle ilike '%sala de la Biblioteca Cabrera%'
   or array_to_string(history, ' ') ilike '%sala de la Biblioteca Cabrera%'
   or array_to_string(manifesto, ' ') ilike '%sala de la Biblioteca Cabrera%'
   or highlighted_quote ilike '%sala de la Biblioteca Cabrera%';

-- 2) Corregir. Solo toca las filas que tienen la frase.
begin;

update public.works
set short_description = replace(short_description, 'sala de la Biblioteca Cabrera', 'sala en la Biblioteca Cabrera')
where short_description like '%sala de la Biblioteca Cabrera%';

update public.works
set full_description = replace(full_description, 'sala de la Biblioteca Cabrera', 'sala en la Biblioteca Cabrera')
where full_description like '%sala de la Biblioteca Cabrera%';

update public.works
set artistic_text = replace(artistic_text, 'sala de la Biblioteca Cabrera', 'sala en la Biblioteca Cabrera')
where artistic_text like '%sala de la Biblioteca Cabrera%';

update public.news_posts
set excerpt = replace(excerpt, 'sala de la Biblioteca Cabrera', 'sala en la Biblioteca Cabrera')
where excerpt like '%sala de la Biblioteca Cabrera%';

update public.news_posts
set content = replace(content, 'sala de la Biblioteca Cabrera', 'sala en la Biblioteca Cabrera')
where content like '%sala de la Biblioteca Cabrera%';

update public.group_info
set subtitle = replace(subtitle, 'sala de la Biblioteca Cabrera', 'sala en la Biblioteca Cabrera'),
    history = (select coalesce(array_agg(replace(h, 'sala de la Biblioteca Cabrera', 'sala en la Biblioteca Cabrera') order by n), '{}') from unnest(history) with ordinality as t(h, n)),
    manifesto = (select coalesce(array_agg(replace(m, 'sala de la Biblioteca Cabrera', 'sala en la Biblioteca Cabrera') order by n), '{}') from unnest(manifesto) with ordinality as t(m, n)),
    highlighted_quote = replace(highlighted_quote, 'sala de la Biblioteca Cabrera', 'sala en la Biblioteca Cabrera')
where subtitle like '%sala de la Biblioteca Cabrera%'
   or array_to_string(history, ' ') like '%sala de la Biblioteca Cabrera%'
   or array_to_string(manifesto, ' ') like '%sala de la Biblioteca Cabrera%'
   or highlighted_quote like '%sala de la Biblioteca Cabrera%';

commit;

-- 3) Verificar: volver a correr el SELECT del paso 1; no tiene que devolver filas.
