import express from "express";
import cors from "cors";
import path from "path";
import { env } from "./config/env";
import { errorMiddleware } from "./middleware/error.middleware";
import authRoutes from "./routes/auth.routes";
import productsRoutes from "./routes/products.routes";
import brandsRoutes from "./routes/brands.routes";
import categoriesRoutes from "./routes/categories.routes";
import uploadRoutes from "./routes/upload.routes";

const app = express();

app.use(cors({ origin: env.corsOrigin }));
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));

app.use("/api/admin", authRoutes);
app.use("/api/products", productsRoutes);
app.use("/api/brands", brandsRoutes);
app.use("/api/categories", categoriesRoutes);
app.use("/api/upload", uploadRoutes);

app.use(errorMiddleware);

export default app;
