import { Request, Response } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { slugify } from "../utils/slugify";
import { ApiError } from "../middleware/error.middleware";

const brandSchema = z.object({
  name: z.string().min(1),
  logoUrl: z.string().optional().nullable(),
});

export async function listBrands(_req: Request, res: Response) {
  const brands = await prisma.brand.findMany({ orderBy: { name: "asc" } });
  res.json(brands);
}

export async function createBrand(req: Request, res: Response) {
  const data = brandSchema.parse(req.body);
  const brand = await prisma.brand.create({
    data: { ...data, slug: slugify(data.name) },
  });
  res.status(201).json(brand);
}

export async function updateBrand(req: Request, res: Response) {
  const data = brandSchema.partial().parse(req.body);
  const brand = await prisma.brand.update({
    where: { id: req.params.id },
    data: { ...data, ...(data.name ? { slug: slugify(data.name) } : {}) },
  });
  res.json(brand);
}

export async function deleteBrand(req: Request, res: Response) {
  const perfumeCount = await prisma.perfume.count({
    where: { brandId: req.params.id },
  });
  if (perfumeCount > 0) {
    throw new ApiError(
      400,
      "No se puede eliminar la marca: tiene perfumes asociados"
    );
  }
  await prisma.brand.delete({ where: { id: req.params.id } });
  res.status(204).send();
}
