import { Request, Response } from "express";
import { Prisma } from "@prisma/client";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { slugify } from "../utils/slugify";
import { ApiError } from "../middleware/error.middleware";

const genderEnum = z.enum(["HOMBRE", "MUJER", "UNISEX"]);
const typeEnum = z.enum(["ARABE", "DISENADOR", "NICHO"]);

const sizeSchema = z.object({
  ml: z.number().int().positive(),
  price: z.number().positive(),
  stock: z.number().int().min(0),
});

const perfumeSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  brandId: z.string().min(1),
  categoryId: z.string().min(1),
  gender: genderEnum,
  type: typeEnum,
  price: z.number().positive(),
  salePrice: z.number().positive().optional().nullable(),
  stock: z.number().int().min(0),
  olfactoryFamily: z.string().min(1),
  topNotes: z.string().min(1),
  heartNotes: z.string().min(1),
  baseNotes: z.string().min(1),
  mainImage: z.string().min(1),
  isFeatured: z.boolean().optional(),
  isActive: z.boolean().optional(),
  isBestSeller: z.boolean().optional(),
  salesCount: z.number().int().min(0).optional(),
  sizes: z.array(sizeSchema).optional().default([]),
  images: z.array(z.string()).optional().default([]),
});

const PUBLIC_INCLUDE = {
  brand: true,
  category: true,
  sizes: true,
  images: { orderBy: { order: "asc" as const } },
};

function buildSort(sort?: string): Prisma.PerfumeOrderByWithRelationInput {
  switch (sort) {
    case "price_asc":
      return { price: "asc" };
    case "price_desc":
      return { price: "desc" };
    case "bestseller":
      return { salesCount: "desc" };
    case "az":
      return { name: "asc" };
    case "newest":
    default:
      return { createdAt: "desc" };
  }
}

export async function listProducts(req: Request, res: Response) {
  const {
    gender,
    type,
    brandId,
    categoryId,
    minPrice,
    maxPrice,
    size,
    inStock,
    sort,
    search,
    page = "1",
    pageSize = "24",
  } = req.query as Record<string, string>;

  const where: Prisma.PerfumeWhereInput = { isActive: true };

  if (gender) where.gender = gender as Prisma.EnumGenderFilter["equals"];
  if (type) where.type = type as Prisma.EnumPerfumeTypeFilter["equals"];
  if (brandId) where.brandId = brandId;
  if (categoryId) where.categoryId = categoryId;
  if (inStock === "true") where.stock = { gt: 0 };
  if (minPrice || maxPrice) {
    where.price = {
      ...(minPrice ? { gte: Number(minPrice) } : {}),
      ...(maxPrice ? { lte: Number(maxPrice) } : {}),
    };
  }
  if (size) {
    where.sizes = { some: { ml: Number(size) } };
  }
  if (search) {
    where.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { brand: { name: { contains: search, mode: "insensitive" } } },
      { olfactoryFamily: { contains: search, mode: "insensitive" } },
    ];
  }

  const take = Math.min(Number(pageSize) || 24, 60);
  const skip = (Math.max(Number(page) || 1, 1) - 1) * take;

  const [items, total] = await Promise.all([
    prisma.perfume.findMany({
      where,
      include: PUBLIC_INCLUDE,
      orderBy: buildSort(sort),
      take,
      skip,
    }),
    prisma.perfume.count({ where }),
  ]);

  res.json({ items, total, page: Number(page) || 1, pageSize: take });
}

export async function searchSuggestions(req: Request, res: Response) {
  const q = (req.query.q as string) ?? "";
  if (!q.trim()) return res.json([]);

  const items = await prisma.perfume.findMany({
    where: {
      isActive: true,
      OR: [
        { name: { contains: q, mode: "insensitive" } },
        { brand: { name: { contains: q, mode: "insensitive" } } },
        { olfactoryFamily: { contains: q, mode: "insensitive" } },
      ],
    },
    include: { brand: true },
    take: 8,
  });

  res.json(
    items.map((p) => ({
      id: p.id,
      name: p.name,
      slug: p.slug,
      brand: p.brand.name,
      mainImage: p.mainImage,
      price: p.price,
    }))
  );
}

export async function getProductBySlug(req: Request, res: Response) {
  const perfume = await prisma.perfume.findUnique({
    where: { slug: req.params.slug },
    include: PUBLIC_INCLUDE,
  });
  if (!perfume) throw new ApiError(404, "Perfume no encontrado");

  const related = await prisma.perfume.findMany({
    where: {
      isActive: true,
      id: { not: perfume.id },
      OR: [{ categoryId: perfume.categoryId }, { brandId: perfume.brandId }],
    },
    include: PUBLIC_INCLUDE,
    take: 4,
  });

  res.json({ ...perfume, related });
}

export async function createProduct(req: Request, res: Response) {
  const data = perfumeSchema.parse(req.body);
  const { sizes, images, ...rest } = data;

  const perfume = await prisma.perfume.create({
    data: {
      ...rest,
      slug: slugify(data.name),
      sizes: { create: sizes },
      images: { create: images.map((url, order) => ({ url, order })) },
    },
    include: PUBLIC_INCLUDE,
  });

  res.status(201).json(perfume);
}

export async function updateProduct(req: Request, res: Response) {
  const data = perfumeSchema.partial().parse(req.body);
  const { sizes, images, ...rest } = data;

  const updateData: Prisma.PerfumeUpdateInput = {
    ...rest,
    ...(data.name ? { slug: slugify(data.name) } : {}),
  };

  if (sizes) {
    await prisma.productSize.deleteMany({ where: { perfumeId: req.params.id } });
    updateData.sizes = { create: sizes };
  }
  if (images) {
    await prisma.productImage.deleteMany({ where: { perfumeId: req.params.id } });
    updateData.images = { create: images.map((url, order) => ({ url, order })) };
  }

  const perfume = await prisma.perfume.update({
    where: { id: req.params.id },
    data: updateData,
    include: PUBLIC_INCLUDE,
  });

  res.json(perfume);
}

export async function deleteProduct(req: Request, res: Response) {
  await prisma.perfume.delete({ where: { id: req.params.id } });
  res.status(204).send();
}

export async function adminListProducts(_req: Request, res: Response) {
  const items = await prisma.perfume.findMany({
    include: PUBLIC_INCLUDE,
    orderBy: { createdAt: "desc" },
  });
  res.json(items);
}
