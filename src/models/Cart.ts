import mongoose, { Schema, Document } from "mongoose";

interface CartItem {
  product: mongoose.Types.ObjectId;
  quantity: number;
  total_price: number;
}

export interface ICart extends Document {
  user: mongoose.Types.ObjectId;
  items: CartItem[];
  cart_total: number;
}

const CartItemSchema = new Schema<CartItem>({
  product: { type: Schema.Types.ObjectId, ref: "Product" },
  quantity: { type: Number, required: true },
  total_price: { type: Number, required: true }
});

const CartSchema = new Schema<ICart>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", unique: true },
    items: [CartItemSchema],
    cart_total: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model<ICart>("Cart", CartSchema);