import { createBrandImageResponse } from "@/lib/seo/image-response";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";
export const alt = "Logo de Vamos de Nuevo Grupo de Teatro, de San Carlos de Bolívar";

export default function OpenGraphImage() {
  return createBrandImageResponse({
    ...size,
    eyebrow: "San Carlos de Bolívar",
    title: "Grupo de teatro",
    description:
      "Obras, funciones y reservas en nuestra sala en la Biblioteca Cabrera, Falucho 780.",
  });
}
