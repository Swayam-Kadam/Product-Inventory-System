import { Router } from "express";
import productsController from "./products.controller.js";
import validate from "../../common/middlewares/validate.middleware.js";
import { authenticate } from "../../common/middlewares/auth.middleware.js";
import { createProductDto } from "./dto/create-product.dto.js";
import { queryProductDto } from "./dto/query-product.dto.js";

const router = Router();

router.use(authenticate);

router.post("/", validate(createProductDto), productsController.create);
router.get("/", validate(queryProductDto, "query"), productsController.list);
router.delete("/:id", productsController.remove);

export default router;
