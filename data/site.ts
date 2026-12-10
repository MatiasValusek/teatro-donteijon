import type { ContactChannel } from "@/types/content";
import type { SiteConfig, SiteHighlight, SocialLink } from "@/types/site";

export const siteConfig: SiteConfig = {
  groupName: "Vamos de Nuevo",
  name: "Vamos de Nuevo",
  officialName: "Vamos de Nuevo Grupo de Teatro",
  shortName: "VdN",
  tagline: "Grupo de teatro · Bolívar",
  description:
    "Grupo de teatro de San Carlos de Bolívar. Estrenos, funciones para escuelas y obras en nuestra sala en la Biblioteca Cabrera.",
  footerDescription:
    "Grupo de teatro de Bolívar. Nuestra sala: Biblioteca Cabrera, Falucho 780.",
  email: "vamosdenuevogrupoteatral@gmail.com",
  instagramUrl: "https://www.instagram.com/vamos_de_nuevo_grupodeteatro/",
  instagramHandle: "@vamos_de_nuevo_grupodeteatro",
  facebookUrl: "https://www.facebook.com/vamosdenuevoteatrobolivar",
  youtubeUrl: "https://www.youtube.com/@vamosdenuevobolivar8188",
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
      "Las escuelas vienen a nuestra sala a ver funciones especiales: para muchos chicos y chicas es su primer encuentro con una obra de teatro.",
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
    label: "Escuelas",
    title: "Funciones para colegios e instituciones",
    description:
      "Si querés traer a tus alumnos a ver una obra a nuestra sala, escribinos y coordinamos una fecha. El valor depende de cada obra; si la institución no tiene recursos, buscamos la forma de hacer la función gratis.",
  },
  {
    label: "Uso de la sala",
    title: "¿Tenés un grupo y buscás sala?",
    description:
      "Otros grupos, como Artecon, ya ensayan y hacen funciones en nuestra sala. Las condiciones las acordamos con cada grupo: escribinos con la propuesta y las fechas que buscás, y lo vemos.",
  },
  {
    label: "Sumarte",
    title: "Prensa, propuestas y ganas de actuar",
    description:
      "Notas, entrevistas, propuestas de salas o ganas de sumarte al grupo: contanos y te respondemos.",
  },
];
