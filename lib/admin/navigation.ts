import {
  CalendarDays,
  Drama,
  Inbox,
  LayoutDashboard,
  Newspaper,
  Settings2,
  Ticket,
  Users,
  type LucideIcon,
} from "lucide-react";

export type AdminNavigationItem = {
  href: string;
  label: string;
  description: string;
  icon: LucideIcon;
};

export const adminNavigation: AdminNavigationItem[] = [
  {
    href: "/admin",
    icon: LayoutDashboard,
    label: "Inicio",
    description: "Resumen general y accesos rapidos del panel interno.",
  },
  {
    href: "/admin/obras",
    icon: Drama,
    label: "Obras",
    description: "Gestiona el repertorio, su estado editorial y el orden del catalogo.",
  },
  {
    href: "/admin/funciones",
    icon: CalendarDays,
    label: "Funciones",
    description: "Organiza agenda, sedes, horarios y enlaces de reserva.",
  },
  {
    href: "/admin/novedades",
    icon: Newspaper,
    label: "Novedades",
    description: "Administra noticias, estrenos, prensa, talleres y anuncios.",
  },
  {
    href: "/admin/reservas",
    icon: Ticket,
    label: "Reservas",
    description: "Consulta las reservas internas que llegan desde las funciones publicas.",
  },
  {
    href: "/admin/contacto",
    icon: Inbox,
    label: "Contacto",
    description: "Revisa los mensajes generales enviados desde la web publica.",
  },
  {
    href: "/admin/integrantes",
    icon: Users,
    label: "Integrantes",
    description: "Edita las fichas de quienes forman parte del grupo.",
  },
  {
    href: "/admin/grupo",
    icon: Settings2,
    label: "Grupo",
    description: "Actualiza la informacion institucional base del sitio.",
  },
];

export function isAdminPathActive(pathname: string, href: string) {
  if (href === "/admin") {
    return pathname === href;
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

function getAdminSection(pathname: string) {
  return (
    adminNavigation.find((item) => isAdminPathActive(pathname, item.href)) ??
    adminNavigation[0]
  );
}

export function getAdminHeaderMeta(pathname: string) {
  const section = getAdminSection(pathname);
  const segments = pathname.split("/").filter(Boolean);
  const actionSegment = segments[2];

  let actionLabel: string | null = null;

  if (actionSegment === "nueva" || actionSegment === "nuevo") {
    actionLabel = "Nuevo";
  } else if (actionSegment) {
    actionLabel = "Editar";
  }

  const crumbs: Array<{ label: string; href?: string }> = [
    { label: "Panel", href: "/admin" },
  ];

  if (section.href !== "/admin") {
    crumbs.push({
      label: section.label,
      href: actionLabel ? section.href : undefined,
    });
  }

  if (actionLabel && section.href !== "/admin") {
    crumbs.push({ label: actionLabel });
  }

  return {
    title: section.label,
    crumbs,
  };
}
