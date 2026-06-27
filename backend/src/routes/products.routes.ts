import { Router } from "express";
import {
  adminListProducts,
  createProduct,
  deleteProduct,
  getProductBySlug,
  listProducts,
  searchSuggestions,
  updateProduct,
} from "../controllers/products.controller";
import { requireAdmin } from "../middleware/auth.middleware";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();

router.get("/", asyncHandler(listProducts));
router.get("/search", asyncHandler(searchSuggestions));
router.get("/admin/all", requireAdmin, asyncHandler(adminListProducts));
router.get("/:slug", asyncHandler(getProductBySlug));
router.post("/", requireAdmin, asyncHandler(createProduct));
router.put("/:id", requireAdmin, asyncHandler(updateProduct));
router.delete("/:id", requireAdmin, asyncHandler(deleteProduct));

export default router;
