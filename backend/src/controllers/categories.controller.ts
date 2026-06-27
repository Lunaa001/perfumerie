import { Request, Response } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { slugify } from "../utils/slugify";
import { ApiError } from "../middleware/error.middleware";

const categorySchema = z.object({
  name: z.string().min(1),
});

export async function listCategories(_req: Request, res: Response) {
  const categories = await prisma.category.findMany({ orderBy: { name: "asc" } });
  res.json(categories);
}

export async function createCategory(req: Request, res: Response) {
  const data = categorySchema.parse(req.body);
  const category = await prisma.category.create({
    data: { ...data, slug: slugify(data.name) },
  });
  res.status(201).json(category);
}

export async function updateCategory(req: Request, res: Response) {
  const data = categorySchema.partial().parse(req.body);
  const category = await prisma.category.update({
    where: { id: req.params.id },
    data: { ...data, ...(data.name ? { slug: slugify(data.name) } : {}) },
  });
  res.json(category);
}

export async function deleteCategory(req: Request, res: Response) {
  const perfumeCount = await prisma.perfume.count({
    where: { categoryId: req.params.id },
  });
  if (perfumeCount > 0) {
    throw new ApiError(
      400,
      "No se puede eliminar la categoría: tiene perfumes asociados"
    );
  }
  await prisma.category.delete({ where: { id: req.params.id } });
  res.status(204).send();
}
