import { z } from "zod";

export const featureSchema = z.object({
  productId: z.string()
});