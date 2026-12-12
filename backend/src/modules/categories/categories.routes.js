import { Router } from "express";
import categoriesController from "./categories.controller.js";
import { authenticate } from "../../common/middlewares/auth.middleware.js";

const router = Router();

router.get("/", authenticate, categoriesController.list);

export default router;
