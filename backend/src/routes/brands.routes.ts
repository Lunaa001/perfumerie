import { Router } from "express";
import {
  createBrand,
  deleteBrand,
  listBrands,
  updateBrand,
} from "../controllers/brands.controller";
import { requireAdmin } from "../middleware/auth.middleware";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();

router.get("/", asyncHandler(listBrands));
router.post("/", requireAdmin, asyncHandler(createBrand));
router.put("/:id", requireAdmin, asyncHandler(updateBrand));
router.delete("/:id", requireAdmin, asyncHandler(deleteBrand));

export default router;
