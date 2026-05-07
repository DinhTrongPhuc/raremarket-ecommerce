import { Router } from "express";
import { categoryController } from "./../../presentation/controllers/CategoryController";

const router = Router();

router.get("/", (req, res) => categoryController.listCategories(req, res));

export default router;
