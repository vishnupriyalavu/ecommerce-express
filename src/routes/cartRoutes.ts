import express from "express";
import {
  addToCart,
  getCart,
  removeItem,
  clearCart
} from "../controllers/cartController";

import { protect } from "../middleware/authMiddleware";
import { validate } from "../middleware/validate";
import { addToCartSchema } from "../validators/cartValidator";

const router = express.Router();

/*
   PROTECTED ROUTES (Buyer Only)
*/

router.post(
  "/",
  protect,
  validate(addToCartSchema),
  addToCart
);

router.get(
  "/",
  protect,
  getCart
);

router.delete(
  "/:productId",
  protect,
  removeItem
);

router.delete(
  "/",
  protect,
  clearCart
);

export default router;