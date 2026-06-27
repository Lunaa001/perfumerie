import { Router } from "express";
import { upload } from "../config/multer.config";
import { uploadImage } from "../controllers/upload.controller";
import { requireAdmin } from "../middleware/auth.middleware";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();

router.post("/", requireAdmin, upload.single("image"), asyncHandler(uploadImage));

export default router;
