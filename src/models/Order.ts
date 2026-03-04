import mongoose, { Schema, Document } from "mongoose";

interface OrderItem {
  product: mongoose.Types.ObjectId;
  quantity: number;
  total_price: number;
}

export interface IOrder extends Document {
  user: mongoose.Types.ObjectId;
  items: OrderItem[];
  shipping_address: string;
  payment_method: string;
  order_total: number;
  status: "pending" | "shipped" | "delivered";
}

const OrderItemSchema = new Schema<OrderItem>({
  product: { type: Schema.Types.ObjectId, ref: "Product" },
  quantity: { type: Number, required: true },
  total_price: { type: Number, required: true }
});

const OrderSchema = new Schema<IOrder>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User" },
    items: [OrderItemSchema],
    shipping_address: { type: String, required: true },
    payment_method: { type: String, required: true },
    order_total: { type: Number, required: true },
    status: {
      type: String,
      enum: ["pending", "shipped", "delivered"],
      default: "pending"
    }
  },
  { timestamps: true }
);

export default mongoose.model<IOrder>("Order", OrderSchema);