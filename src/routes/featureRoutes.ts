import express from "express";
import {
  addFeatured,
  removeFeatured,
  getFeatured
} from "../controllers/featureController";

import { protect, authorizeRoles } from "../middleware/authMiddleware";
import { validate } from "../middleware/validate";
import { featureSchema } from "../validators/featureValidator";

const router = express.Router();

/*
   PUBLIC ROUTE
*/
router.get("/", getFeatured);

/*
   SELLER ONLY ROUTES
*/
router.post(
  "/",
  protect,
  authorizeRoles("seller"),
  validate(featureSchema),
  addFeatured
);

router.delete(
  "/:productId",
  protect,
  authorizeRoles("seller"),
  removeFeatured
);

export default router;