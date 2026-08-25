import virgen from "@/assets/prod-virgen.jpg";
import rosario from "@/assets/prod-rosario.jpg";
import vela from "@/assets/prod-vela.jpg";
import biblia from "@/assets/prod-biblia.jpg";
import caliz from "@/assets/prod-caliz.jpg";
import crucifijo from "@/assets/prod-crucifijo.jpg";
import sagrado from "@/assets/prod-sagrado.jpg";

export type Category = "imagenes" | "rosarios" | "velas" | "biblias" | "liturgicos";

export const categories: { id: Category; name: string; description: string }[] = [
  { id: "imagenes", name: "Imágenes Religiosas", description: "Esculturas que inspiran devoción y recogimiento." },
  { id: "rosarios", name: "Rosarios", description: "Cuentas bendecidas para acompañar tu oración." },
  { id: "velas", name: "Velas", description: "Luz cálida que eleva cada intención al cielo." },
  { id: "biblias", name: "Biblias y Libros", description: "La Palabra encuadernada con esmero artesanal." },
  { id: "liturgicos", name: "Artículos Litúrgicos", description: "Piezas sagradas para el servicio del altar." },
];

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  material: string;
  image: string;
  shortDescription: string;
  description: string;
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: "virgen-inmaculada",
    name: "Virgen Inmaculada de Porcelana",
    price: 405000,
    category: "imagenes",
    material: "Porcelana",
    image: virgen,
    shortDescription: "Escultura de porcelana fina con detalles dorados a mano.",
    description: "Una representación serena de la Virgen María, modelada en porcelana blanca con corona y bordes pintados a mano en oro. Pieza ideal para presidir el altar familiar y acompañar la oración cotidiana.",
    featured: true,
  },
  {
    id: "rosario-madera-olivo",
    name: "Rosario de Madera de Olivo",
    price: 110000,
    category: "rosarios",
    material: "Madera de olivo",
    image: rosario,
    shortDescription: "Rosario artesanal con cuentas talladas y crucifijo en plata.",
    description: "Cuentas torneadas en madera de olivo de Tierra Santa, unidas por una cadena delicada y rematadas con un crucifijo ornamental en plata. Cada misterio se reza con la calidez de la madera entre las manos.",
    featured: true,
  },
  {
    id: "vela-sagrada-familia",
    name: "Vela Devocional Sagrada Familia",
    price: 81000,
    category: "velas",
    material: "Cera de parafina",
    image: vela,
    shortDescription: "Vela votiva con ilustración dorada de la Sagrada Familia.",
    description: "Encendida en momentos de oración, esta vela ilumina el hogar con la presencia silenciosa de la Sagrada Familia. Combustión prolongada y aroma neutro para acompañar la meditación.",
    featured: true,
  },
  {
    id: "biblia-cuero",
    name: "Biblia de Cuero con Bordes Dorados",
    price: 295000,
    category: "biblias",
    material: "Cuero auténtico",
    image: biblia,
    shortDescription: "Edición devocional encuadernada en cuero, papel biblia, bordes en oro.",
    description: "La Sagrada Escritura presentada con la dignidad que merece: cubierta de cuero genuino cosido a mano, hojas de papel biblia y bordes laminados en oro. Una compañera duradera para toda una vida de lectura orante.",
    featured: true,
  },
  {
    id: "caliz-dorado",
    name: "Cáliz y Patena Dorados",
    price: 1440000,
    category: "liturgicos",
    material: "Metal bañado en oro",
    image: caliz,
    shortDescription: "Juego litúrgico para la celebración eucarística.",
    description: "Cáliz cincelado con motivos eucarísticos y patena a juego, ambos bañados en oro de 24 quilates. Pieza pensada para sacerdotes y sacristías que desean elevar la liturgia con la nobleza de los metales sagrados.",
    featured: true,
  },
  {
    id: "crucifijo-pared",
    name: "Crucifijo de Pared Ornamentado",
    price: 655000,
    category: "imagenes",
    material: "Madera y pan de oro",
    image: crucifijo,
    shortDescription: "Crucifijo tallado en madera con detalles en pan de oro.",
    description: "Tallado a mano por artesanos devotos, este crucifijo combina la nobleza de la madera oscura con la luminosidad del pan de oro. Una pieza para bendecir hogares, capillas y oratorios.",
  },
  {
    id: "sagrado-corazon",
    name: "Sagrado Corazón de Jesús",
    price: 340000,
    category: "imagenes",
    material: "Porcelana pintada",
    image: sagrado,
    shortDescription: "Imagen del Sagrado Corazón en porcelana pintada a mano.",
    description: "Representación íntima del Sagrado Corazón de Jesús, pintada a mano con suaves detalles dorados en el manto. Una invitación constante a la confianza y la entrega.",
  },
  {
    id: "rosario-cristal",
    name: "Rosario de Cristal Tallado",
    price: 170000,
    category: "rosarios",
    material: "Cristal y metal",
    image: rosario,
    shortDescription: "Rosario translúcido con destellos como gotas de luz.",
    description: "Cuentas de cristal facetado que reflejan la luz como pequeñas oraciones suspendidas. Engastes metálicos delicados y crucifijo grabado a mano.",
  },
];

export const formatCOP = (n: number) =>
  new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(n);

export const materials = Array.from(new Set(products.map((p) => p.material)));

export const getProduct = (id: string) => products.find((p) => p.id === id);
export const getRelated = (id: string, category: Category) =>
  products.filter((p) => p.id !== id && p.category === category).slice(0, 4);
