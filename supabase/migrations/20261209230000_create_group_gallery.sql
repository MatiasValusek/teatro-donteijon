-- Galería de fotos del grupo (/nosotros). La tabla estaba en la migración inicial,
-- pero no existe en la base de producción. Se crea igual que work_gallery.
create table if not exists public.group_gallery (
  id uuid primary key default gen_random_uuid(),
  group_info_id uuid not null references public.group_info(id) on delete cascade,
  image_url text not null,
  alt_text text not null,
  caption text not null default '',
  category text not null default '',
  sort_order integer not null default 0 check (sort_order >= 0),
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists group_gallery_group_sort_idx
  on public.group_gallery (group_info_id, sort_order, created_at);

alter table public.group_gallery enable row level security;

drop policy if exists "group_gallery_public_read" on public.group_gallery;
create policy "group_gallery_public_read"
on public.group_gallery
for select
to anon, authenticated
using (true);

drop policy if exists "group_gallery_authenticated_manage" on public.group_gallery;
create policy "group_gallery_authenticated_manage"
on public.group_gallery
for all
to authenticated
using (true)
with check (true);

grant select on public.group_gallery to anon;
grant select, insert, update, delete on public.group_gallery to authenticated;

-- Para que la API de Supabase vea la tabla nueva enseguida.
notify pgrst, 'reload schema';
