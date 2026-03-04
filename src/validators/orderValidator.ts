import { z } from "zod";

export const createOrderSchema = z.object({
  shipping_address: z.string().min(5),
  payment_method: z.string().min(2)
});