import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const PLACEHOLDER = "/uploads/placeholder-perfume.svg";

const brandNames = [
  "Dior",
  "Chanel",
  "Lattafa",
  "Armaf",
  "Versace",
  "Yves Saint Laurent",
  "Creed",
  "Paco Rabanne",
];

const categoryNames = ["Eau de Parfum", "Eau de Toilette", "Edición Limitada"];

const perfumesData = [
  {
    name: "Sauvage",
    brand: "Dior",
    category: "Eau de Toilette",
    gender: "HOMBRE" as const,
    type: "DISENADOR" as const,
    price: 145000,
    olfactoryFamily: "Amaderada Aromática",
    topNotes: "Bergamota, Pimienta de Sichuan",
    heartNotes: "Lavanda, Geranio, Elemi",
    baseNotes: "Ambroxan, Cedro, Labdano",
    description:
      "Una fragancia fresca y potente inspirada en paisajes salvajes, con un carácter masculino contemporáneo.",
    isFeatured: true,
    isBestSeller: true,
    salesCount: 320,
    sizes: [
      { ml: 60, price: 110000, stock: 12 },
      { ml: 100, price: 145000, stock: 20 },
    ],
  },
  {
    name: "Bleu de Chanel",
    brand: "Chanel",
    category: "Eau de Parfum",
    gender: "HOMBRE" as const,
    type: "DISENADOR" as const,
    price: 160000,
    olfactoryFamily: "Amaderada Aromática",
    topNotes: "Pomelo, Limón, Menta",
    heartNotes: "Jengibre, Nuez Moscada, Jazmín",
    baseNotes: "Incienso, Vetiver, Cedro, Sándalo",
    description:
      "Elegancia atemporal con un toque amaderado profundo, ideal para el hombre seguro y refinado.",
    isFeatured: true,
    isBestSeller: true,
    salesCount: 280,
    sizes: [
      { ml: 50, price: 130000, stock: 10 },
      { ml: 100, price: 160000, stock: 15 },
    ],
  },
  {
    name: "Asad",
    brand: "Lattafa",
    category: "Eau de Parfum",
    gender: "HOMBRE" as const,
    type: "ARABE" as const,
    price: 65000,
    olfactoryFamily: "Oriental Especiada",
    topNotes: "Canela, Manzana",
    heartNotes: "Lavanda, Geranio",
    baseNotes: "Cuero, Ámbar, Almizcle",
    description:
      "Una interpretación árabe intensa y especiada, de gran proyección y larga duración.",
    isFeatured: true,
    isBestSeller: true,
    salesCount: 410,
    sizes: [{ ml: 100, price: 65000, stock: 30 }],
  },
  {
    name: "Club de Nuit Intense",
    brand: "Armaf",
    category: "Eau de Toilette",
    gender: "HOMBRE" as const,
    type: "ARABE" as const,
    price: 55000,
    olfactoryFamily: "Amaderada Fougère",
    topNotes: "Piña, Manzana, Limón Negro",
    heartNotes: "Abedul, Jazmín, Albaricoque",
    baseNotes: "Almizcle, Roble, Ámbar",
    description: "El clásico árabe de alta proyección, comparado por su carácter con grandes íconos franceses.",
    isFeatured: false,
    isBestSeller: true,
    salesCount: 390,
    sizes: [{ ml: 105, price: 55000, stock: 25 }],
  },
  {
    name: "Eros",
    brand: "Versace",
    category: "Eau de Toilette",
    gender: "HOMBRE" as const,
    type: "DISENADOR" as const,
    price: 120000,
    olfactoryFamily: "Amaderada Aromática Fougère",
    topNotes: "Menta, Manzana Verde, Limón",
    heartNotes: "Tonka, Geranio, Salvia Ambreína",
    baseNotes: "Vainilla, Vetiver, Cedro, Ámbar",
    description: "Pasión e intensidad mediterránea en un frasco icónico inspirado en la mitología griega.",
    isFeatured: false,
    isBestSeller: false,
    salesCount: 150,
    sizes: [{ ml: 100, price: 120000, stock: 18 }],
  },
  {
    name: "Black Opium",
    brand: "Yves Saint Laurent",
    category: "Eau de Parfum",
    gender: "MUJER" as const,
    type: "DISENADOR" as const,
    price: 155000,
    olfactoryFamily: "Oriental Vanille",
    topNotes: "Café, Pera, Mandarina Naranja",
    heartNotes: "Jazmín, Flor de Naranjo, Almendra",
    baseNotes: "Vainilla, Pachuli, Cedro",
    description: "Adictiva y seductora, una fragancia femenina con carácter rebelde y sensual.",
    isFeatured: true,
    isBestSeller: true,
    salesCount: 300,
    sizes: [
      { ml: 50, price: 125000, stock: 10 },
      { ml: 90, price: 155000, stock: 14 },
    ],
  },
  {
    name: "Coco Mademoiselle",
    brand: "Chanel",
    category: "Eau de Parfum",
    gender: "MUJER" as const,
    type: "DISENADOR" as const,
    price: 170000,
    olfactoryFamily: "Chipre Floral",
    topNotes: "Naranja, Bergamota, Pomelo",
    heartNotes: "Rosa, Jazmín, Litchi",
    baseNotes: "Pachuli, Vetiver, Almizcle Blanco",
    description: "Sofisticación parisina pura, fresca y envolvente al mismo tiempo.",
    isFeatured: true,
    isBestSeller: false,
    salesCount: 190,
    sizes: [{ ml: 100, price: 170000, stock: 9 }],
  },
  {
    name: "Khamrah",
    brand: "Lattafa",
    category: "Eau de Parfum",
    gender: "UNISEX" as const,
    type: "ARABE" as const,
    price: 70000,
    olfactoryFamily: "Oriental Gourmand",
    topNotes: "Canela, Dátil, Bergamota",
    heartNotes: "Praliné, Pastel de Especias",
    baseNotes: "Ámbar, Vainilla, Almizcle Cremoso",
    description: "Una experiencia gourmand cálida y envolvente, perfecta para climas fríos.",
    isFeatured: true,
    isBestSeller: true,
    salesCount: 260,
    sizes: [{ ml: 100, price: 70000, stock: 22 }],
  },
  {
    name: "Aventus",
    brand: "Creed",
    category: "Edición Limitada",
    gender: "HOMBRE" as const,
    type: "NICHO" as const,
    price: 350000,
    olfactoryFamily: "Frutal Chipre",
    topNotes: "Piña, Bergamota, Manzana Negra, Grosella Negra",
    heartNotes: "Rosa, Abedul, Pachuli, Jazmín Marroquí",
    baseNotes: "Almizcle, Roble Musgo, Ámbar, Vainilla",
    description: "Icono del nicho moderno, símbolo de éxito y poder con un carácter frutal afrutado único.",
    isFeatured: true,
    isBestSeller: false,
    salesCount: 95,
    sizes: [{ ml: 100, price: 350000, stock: 5 }],
  },
  {
    name: "1 Million",
    brand: "Paco Rabanne",
    category: "Eau de Toilette",
    gender: "HOMBRE" as const,
    type: "DISENADOR" as const,
    price: 130000,
    olfactoryFamily: "Oriental Especiada",
    topNotes: "Pomelo, Menta, Mandarina",
    heartNotes: "Canela, Rosa, Especias",
    baseNotes: "Cuero, Ámbar, Pachuli",
    description: "Atrevido y lujoso, una fragancia que evoca riqueza y magnetismo.",
    isFeatured: false,
    isBestSeller: true,
    salesCount: 270,
    sizes: [{ ml: 100, price: 130000, stock: 16 }],
  },
  {
    name: "Libre",
    brand: "Yves Saint Laurent",
    category: "Eau de Parfum",
    gender: "MUJER" as const,
    type: "DISENADOR" as const,
    price: 165000,
    olfactoryFamily: "Floral Aromática",
    topNotes: "Lavanda, Mandarina",
    heartNotes: "Flor de Naranjo, Jazmín",
    baseNotes: "Vainilla, Almizcle, Cedro",
    description: "Un himno a la libertad femenina, contraste entre lavanda fresca y vainilla cálida.",
    isFeatured: false,
    isBestSeller: false,
    salesCount: 110,
    sizes: [{ ml: 90, price: 165000, stock: 8 }],
  },
  {
    name: "Bad Boy",
    brand: "Carolina Herrera",
    category: "Eau de Toilette",
    gender: "HOMBRE" as const,
    type: "DISENADOR" as const,
    price: 125000,
    olfactoryFamily: "Amaderada Especiada",
    topNotes: "Anís, Bergamota",
    heartNotes: "Lavanda, Cacao",
    baseNotes: "Haba Tonka, Cedro, Vetiver",
    description: "Carácter rebelde y elegante en un frasco con forma de torso masculino icónico.",
    isFeatured: false,
    isBestSeller: false,
    salesCount: 130,
    sizes: [{ ml: 100, price: 125000, stock: 11 }],
  },
  {
    name: "Yara",
    brand: "Lattafa",
    category: "Eau de Parfum",
    gender: "MUJER" as const,
    type: "ARABE" as const,
    price: 60000,
    olfactoryFamily: "Floral Gourmand",
    topNotes: "Naranja, Mandarina",
    heartNotes: "Flor de Naranjo, Orquídea",
    baseNotes: "Vainilla, Almizcle, Sándalo",
    description: "Dulce y femenina, una de las fragancias árabes más populares por su versatilidad.",
    isFeatured: false,
    isBestSeller: true,
    salesCount: 350,
    sizes: [{ ml: 100, price: 60000, stock: 28 }],
  },
  {
    name: "Stronger With You",
    brand: "Armaf",
    category: "Eau de Toilette",
    gender: "HOMBRE" as const,
    type: "ARABE" as const,
    price: 50000,
    olfactoryFamily: "Aromática Especiada",
    topNotes: "Salvia, Cardamomo, Pera",
    heartNotes: "Lavanda, Canela",
    baseNotes: "Haba Tonka, Cuero, Ámbar",
    description: "Cálida y envolvente, una propuesta accesible de gran carácter.",
    isFeatured: false,
    isBestSeller: false,
    salesCount: 90,
    sizes: [{ ml: 100, price: 50000, stock: 20 }],
  },
  {
    name: "Green Irish Tweed",
    brand: "Creed",
    category: "Edición Limitada",
    gender: "HOMBRE" as const,
    type: "NICHO" as const,
    price: 320000,
    olfactoryFamily: "Aromática Verde",
    topNotes: "Limón, Verbena",
    heartNotes: "Violeta, Iris",
    baseNotes: "Sándalo, Ámbar",
    description: "Frescura verde y elegancia atemporal, un nicho clásico para conocedores.",
    isFeatured: false,
    isBestSeller: false,
    salesCount: 60,
    sizes: [{ ml: 100, price: 320000, stock: 4 }],
  },
  {
    name: "La Vie Est Belle",
    brand: "Lancôme",
    category: "Eau de Parfum",
    gender: "MUJER" as const,
    type: "DISENADOR" as const,
    price: 158000,
    olfactoryFamily: "Floral Gourmand",
    topNotes: "Pera, Grosella Negra",
    heartNotes: "Jazmín, Iris, Azahar",
    baseNotes: "Praliné, Vainilla, Pachuli",
    description: "Una declaración de optimismo, dulce y floral en perfecta armonía.",
    isFeatured: true,
    isBestSeller: false,
    salesCount: 200,
    sizes: [{ ml: 75, price: 158000, stock: 7 }],
  },
  {
    name: "Hawas",
    brand: "Lattafa",
    category: "Eau de Parfum",
    gender: "HOMBRE" as const,
    type: "ARABE" as const,
    price: 62000,
    olfactoryFamily: "Amaderada Aromática",
    topNotes: "Toronja, Manzana",
    heartNotes: "Lavanda, Geranio",
    baseNotes: "Ambroxan, Almizcle",
    description: "Inspirada en grandes clásicos franceses, fresca y de gran proyección.",
    isFeatured: false,
    isBestSeller: true,
    salesCount: 240,
    sizes: [{ ml: 100, price: 62000, stock: 19 }],
  },
  {
    name: "Good Girl",
    brand: "Carolina Herrera",
    category: "Eau de Parfum",
    gender: "MUJER" as const,
    type: "DISENADOR" as const,
    price: 162000,
    olfactoryFamily: "Oriental Floral",
    topNotes: "Almendra, Café",
    heartNotes: "Jazmín Sambac, Tuberosa",
    baseNotes: "Cacao, Haba Tonka, Vainilla",
    description: "Contraste entre luz y oscuridad, en un icónico frasco con forma de tacón.",
    isFeatured: true,
    isBestSeller: true,
    salesCount: 230,
    sizes: [{ ml: 80, price: 162000, stock: 6 }],
  },
];

async function main() {
  console.log("Sembrando base de datos...");

  const adminEmail = "admin@perfumerie.com";
  const adminPassword = "Admin123!";
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  await prisma.admin.upsert({
    where: { email: adminEmail },
    update: {},
    create: { email: adminEmail, passwordHash },
  });

  const brandMap = new Map<string, string>();
  for (const name of [
    ...brandNames,
    "Carolina Herrera",
    "Lancôme",
  ]) {
    const brand = await prisma.brand.upsert({
      where: { slug: slugify(name) },
      update: {},
      create: { name, slug: slugify(name) },
    });
    brandMap.set(name, brand.id);
  }

  const categoryMap = new Map<string, string>();
  for (const name of categoryNames) {
    const category = await prisma.category.upsert({
      where: { slug: slugify(name) },
      update: {},
      create: { name, slug: slugify(name) },
    });
    categoryMap.set(name, category.id);
  }

  for (const p of perfumesData) {
    const slug = slugify(`${p.brand}-${p.name}`);
    const existing = await prisma.perfume.findUnique({ where: { slug } });
    if (existing) continue;

    await prisma.perfume.create({
      data: {
        name: p.name,
        slug,
        description: p.description,
        brandId: brandMap.get(p.brand)!,
        categoryId: categoryMap.get(p.category)!,
        gender: p.gender,
        type: p.type,
        price: p.price,
        stock: p.sizes.reduce((sum, s) => sum + s.stock, 0),
        olfactoryFamily: p.olfactoryFamily,
        topNotes: p.topNotes,
        heartNotes: p.heartNotes,
        baseNotes: p.baseNotes,
        mainImage: PLACEHOLDER,
        isFeatured: p.isFeatured,
        isBestSeller: p.isBestSeller,
        salesCount: p.salesCount,
        sizes: { create: p.sizes },
        images: { create: [{ url: PLACEHOLDER, order: 0 }] },
      },
    });
  }

  console.log(`Listo. Admin: ${adminEmail} / ${adminPassword}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
