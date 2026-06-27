import { Router } from "express";
import {
  createCategory,
  deleteCategory,
  listCategories,
  updateCategory,
} from "../controllers/categories.controller";
import { requireAdmin } from "../middleware/auth.middleware";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();

router.get("/", asyncHandler(listCategories));
router.post("/", requireAdmin, asyncHandler(createCategory));
router.put("/:id", requireAdmin, asyncHandler(updateCategory));
router.delete("/:id", requireAdmin, asyncHandler(deleteCategory));

export default router;
