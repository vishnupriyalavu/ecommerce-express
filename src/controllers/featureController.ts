import { Request, Response } from "express";
import Feature from "../models/Feature";

interface AuthRequest extends Request {
  user?: any;
}

// Add Featured Product
export const addFeatured = async (req: AuthRequest, res: Response) => {
  const { productId } = req.body;

  const feature = await Feature.create({ product: productId });

  res.status(201).json(feature);
};

// Remove Featured Product
export const removeFeatured = async (req: AuthRequest, res: Response) => {
  const { productId } = req.params;

  await Feature.findOneAndDelete({ product: productId });

  res.json({ message: "Removed from featured" });
};

// Get All Featured
export const getFeatured = async (_: Request, res: Response) => {
  const featured = await Feature.find().populate("product");

  res.json(featured);
};