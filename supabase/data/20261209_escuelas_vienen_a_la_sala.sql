-- 2026-12-09 · Las escuelas vienen a la sala (respuesta de Carlos Teijón).
-- APLICADO en Supabase el 2026-12-09 desde el SQL Editor; todos los cambios verificados.
-- La gira gratuita de LA NONA por escuelas en 2026 queda contada como algo que pasó;
-- se corrige solo lo que habla del presente. Además se cargan los autores de
-- DISPARATE y LA NONA y el email del grupo.
-- Cada UPDATE apunta a una fila por id y solo cambia si el texto sigue como estaba.

begin;

-- Grupo: subtítulo, historia (párrafo 3), manifiesto (párrafo 2) y email.
update public.group_info
set subtitle = 'Grupo de teatro de San Carlos de Bolívar. Estrenamos, recibimos a las escuelas en nuestra sala y volvemos a escena, una y otra vez.'
where id = '3183a1a8-0e33-4033-bf81-3f8a9bf64bdb'
  and subtitle = 'Grupo de teatro de San Carlos de Bolívar. Estrenamos, giramos por escuelas y volvemos a escena, una y otra vez.';

update public.group_info
set history[3] = 'El grupo hace funciones a beneficio de la Biblioteca Cabrera, recibe a las escuelas en su sala y trabaja en red con otros grupos de la ciudad, como Artecon y Por el Borde.'
where id = '3183a1a8-0e33-4033-bf81-3f8a9bf64bdb'
  and history[3] = 'El grupo hace funciones a beneficio de la Biblioteca Cabrera, lleva el teatro a las escuelas y trabaja en red con otros grupos de la ciudad, como Artecon y Por el Borde.';

update public.group_info
set manifesto[2] = 'Creemos en el teatro cerca de la gente, en una sala del barrio abierta a toda la ciudad y a sus escuelas.'
where id = '3183a1a8-0e33-4033-bf81-3f8a9bf64bdb'
  and manifesto[2] = 'Creemos en el teatro cerca de la gente, en la sala del barrio, en la escuela y donde nos llamen.';

update public.group_info
set contact_email = 'vamosdenuevogrupoteatral@gmail.com'
where id = '3183a1a8-0e33-4033-bf81-3f8a9bf64bdb'
  and coalesce(contact_email, '') = '';

-- LA NONA: la gira por escuelas pasa a pasado y se carga el autor.
update public.works
set short_description = 'El clásico de Roberto "Tito" Cossa: 120 minutos del mejor teatro nacional, que en 2026 también recorrió las escuelas de Bolívar.',
    full_description = E'LA NONA, de Roberto Cossa, es uno de los grandes clásicos del teatro argentino: una familia que se desarma frente a una abuela que lo devora todo.\n\nVamos de Nuevo la estrenó en su sala de la Biblioteca Cabrera y la despidió del público general después de 14 funciones, muchas a sala llena. Hubo también una función a total beneficio de la Biblioteca.\n\nEn 2026, LA NONA también hizo una gira gratuita por escuelas de Bolívar, con charla con los estudiantes al terminar cada función.'
where id = 'df082788-fb87-4998-b450-82099dfb9832'
  and short_description = 'El clásico de Roberto "Tito" Cossa: 120 minutos del mejor teatro nacional, ahora de gira por las escuelas.';

update public.works
set author = 'Roberto Cossa'
where id = 'df082788-fb87-4998-b450-82099dfb9832'
  and author is null;

-- DISPARATE: autor.
update public.works
set author = 'Guillermo Yanícola'
where id = 'd4e4a399-6cf5-4d22-8560-21881bcc1ca6'
  and author is null;

commit;

-- Para verificar después:
-- select subtitle, history[3], manifesto[2], contact_email from public.group_info;
-- select slug, author, short_description from public.works where slug in ('la-nona', 'disparate');
