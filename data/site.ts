import type { ContactChannel } from "@/types/content";
import type { SiteConfig, SiteHighlight, SocialLink } from "@/types/site";

export const siteConfig: SiteConfig = {
  groupName: "Vamos de Nuevo",
  name: "Vamos de Nuevo",
  officialName: "Vamos de Nuevo Grupo de Teatro",
  shortName: "VdN",
  tagline: "Grupo de teatro · Bolívar",
  description:
    "Grupo de teatro de San Carlos de Bolívar. Estrenos, funciones para escuelas y obras en nuestra sala de la Biblioteca Cabrera.",
  footerDescription:
    "Grupo de teatro de Bolívar. Nuestra sala: Biblioteca Cabrera, Falucho 780.",
  email: "vamosdenuevogrupoteatral@gmail.com",
  instagramUrl: "https://www.instagram.com/vamos_de_nuevo_grupodeteatro/",
  instagramHandle: "@vamos_de_nuevo_grupodeteatro",
  // Pendiente: Carlos tiene que pasar los links de Facebook y YouTube.
  facebookUrl: undefined,
  youtubeUrl: undefined,
  phone: "2314-610010",
  city: "San Carlos de Bolívar, Buenos Aires",
};

export const socialLinks: SocialLink[] = [
  {
    label: "Instagram",
    value: siteConfig.instagramHandle,
    href: siteConfig.instagramUrl,
    external: true,
  },
];

export const companyHighlights: SiteHighlight[] = [
  {
    kicker: "Nuestra sala",
    title: "Biblioteca Cabrera",
    description:
      "Ensayamos y hacemos funciones en Falucho 780, Bolívar. Una sala chica, cercana, donde el público está a un paso de la escena.",
  },
  {
    kicker: "Escuelas",
    title: "Teatro para jóvenes",
    description:
      "Llevamos funciones gratuitas a colegios: para muchos chicos y chicas es su primer encuentro con una obra de teatro.",
  },
  {
    kicker: "Comunidad",
    title: "Red de grupos",
    description:
      "Trabajamos junto a otros grupos de la ciudad, como Artecon, compartiendo salas, público y ganas de hacer teatro.",
  },
];

export const contactTopics: ContactChannel[] = [
  {
    label: "Reservas",
    title: "Entradas y reservas",
    description:
      "Reservá tu lugar para cualquier función llamando al 2314-610010.",
  },
  {
    label: "Escuelas",
    title: "Funciones para colegios e instituciones",
    description:
      "Si querés llevar a tus alumnos al teatro o que vayamos con una obra, escribinos y coordinamos una fecha.",
  },
  {
    label: "Sumarte",
    title: "Prensa, propuestas y ganas de actuar",
    description:
      "Notas, entrevistas, propuestas de salas o ganas de sumarte al grupo: contanos y te respondemos.",
  },
];
