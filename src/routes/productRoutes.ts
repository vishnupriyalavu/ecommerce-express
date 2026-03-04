import express from "express";
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/productController";

import { protect, authorizeRoles } from "../middleware/authMiddleware";
import { validate } from "../middleware/validate";
import {
  createProductSchema,
  updateProductSchema,
} from "../validators/productValidator";

const router = express.Router();

/*
   PUBLIC ROUTES
*/
router.get("/", getProducts);
router.get("/:id", getProductById);

/*
   PROTECTED ROUTES (Seller Only)
*/
router.post(
  "/",
  protect,
  authorizeRoles("seller"),
  validate(createProductSchema),
  createProduct
);

router.put(
  "/:id",
  protect,
  authorizeRoles("seller"),
  validate(updateProductSchema),
  updateProduct
);

router.delete(
  "/:id",
  protect,
  authorizeRoles("seller"),
  deleteProduct
);

export default router;