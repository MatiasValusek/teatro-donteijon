# Vamos de Nuevo — sitio web

Sitio del grupo de teatro **Vamos de Nuevo** (San Carlos de Bolívar): obras, agenda de funciones con reserva por WhatsApp, novedades, el grupo y contacto. Tiene un panel en `/admin` para cargar todo el contenido.

Stack: Next.js 16 (App Router), Tailwind CSS 4 y Supabase (base de datos, login y almacenamiento de imágenes).

## Variables de entorno

Copiá `.env.example` a `.env.local` y completá:

| Variable | Para qué |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL del proyecto de Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Clave pública (anon) de Supabase |
| `NEXT_PUBLIC_SITE_URL` | URL pública del sitio (SEO y links para compartir). Opcional en Vercel |

Sin Supabase configurado, el sitio funciona pero sin contenido.

## Comandos

```bash
npm install        # instalar dependencias
npm run dev        # servidor local en http://localhost:3000
npm run typecheck  # chequeo de tipos
npm run lint       # lint
npm run build      # build de producción
```

## Base de datos

Las migraciones están en `supabase/migrations` y se aplican en orden (con la CLI de Supabase o desde el SQL Editor). `supabase/bootstrap` y `supabase/seed` tienen el esquema inicial y contenido de ejemplo.

## Cargar obras y funciones desde `/admin`

1. **Usuario:** creá un usuario en Supabase → Authentication → Users. Cualquier usuario autenticado puede administrar, así que dejá desactivado el registro público.
2. Entrá a `/login` con ese email y contraseña.
3. **Obras** (`/admin/obras`): título, sinopsis, género, duración, dirección, elenco y portada. Marcá la obra como publicada y "En cartel" para que aparezca en el inicio; "Destacada" la pone primera.
4. **Funciones** (`/admin/funciones`): elegí la obra, fecha y hora, sala, dirección y precio. Solo se muestran las funciones activas y futuras. Si no cargás un link de reserva, el botón abre WhatsApp con un mensaje precargado.
5. **Grupo** (`/admin/grupo`): el teléfono que cargues ahí es el que usan los botones de WhatsApp.

Las imágenes se suben desde el mismo formulario. Las portadas se recortan para llenar el espacio, así que conviene usar fotos horizontales (3:2) con lo importante en el centro.

Los cambios aparecen en el sitio en unos minutos (las páginas se regeneran cada 5 minutos).
