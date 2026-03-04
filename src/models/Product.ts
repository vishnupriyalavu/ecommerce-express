import mongoose, { Schema, Document } from "mongoose";

export interface IProduct extends Document {
  title: string;
  description: string;
  price: number;
  product_img?: string;
}

const ProductSchema = new Schema<IProduct>(
  {
    title: { type: String, required: true },
    description: String,
    price: { type: Number, required: true },
    product_img: String,
  },
  { timestamps: true }
);

export default mongoose.model<IProduct>("Product", ProductSchema);