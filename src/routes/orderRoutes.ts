import express from "express";
import {
  createOrder,
  getMyOrders
} from "../controllers/orderController";

import { protect } from "../middleware/authMiddleware";
import { validate } from "../middleware/validate";
import { createOrderSchema } from "../validators/orderValidator";

const router = express.Router();

/*
   PROTECTED ROUTES
*/

router.post(
  "/",
  protect,
  validate(createOrderSchema),
  createOrder
);

router.get(
  "/my-orders",
  protect,
  getMyOrders
);

export default router;