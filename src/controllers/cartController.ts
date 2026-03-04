import { Request, Response } from "express";
import Cart from "../models/Cart";
import Product from "../models/Product";

interface AuthRequest extends Request {
  user?: any;
}

// Add to Cart
export const addToCart = async (req: AuthRequest, res: Response) => {
  try {
    const { productId, quantity } = req.body;

    const product = await Product.findById(productId);
    if (!product)
      return res.status(404).json({ message: "Product not found" });

    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      cart = await Cart.create({
        user: req.user.id,
        items: [],
        cart_total: 0
      });
    }

    const existingItem = cart.items.find(
      (item) => item.product.toString() === productId
    );

    if (existingItem) {
      existingItem.quantity += quantity;
      existingItem.total_price =
        existingItem.quantity * product.price;
    } else {
      cart.items.push({
        product: product._id,
        quantity,
        total_price: quantity * product.price
      });
    }

    // Recalculate cart total
    cart.cart_total = cart.items.reduce(
      (acc, item) => acc + item.total_price,
      0
    );

    await cart.save();

    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get Cart
export const getCart = async (req: AuthRequest, res: Response) => {
  const cart = await Cart.findOne({ user: req.user.id }).populate("items.product");
  res.json(cart);
};

// Remove Item
export const removeItem = async (req: AuthRequest, res: Response) => {
  const { productId } = req.params;

  const cart = await Cart.findOne({ user: req.user.id });
  if (!cart) return res.status(404).json({ message: "Cart not found" });

  cart.items = cart.items.filter(
    (item) => item.product.toString() !== productId
  );

  cart.cart_total = cart.items.reduce(
    (acc, item) => acc + item.total_price,
    0
  );

  await cart.save();

  res.json(cart);
};

// Clear Cart
export const clearCart = async (req: AuthRequest, res: Response) => {
  const cart = await Cart.findOne({ user: req.user.id });
  if (!cart) return res.status(404).json({ message: "Cart not found" });

  cart.items = [];
  cart.cart_total = 0;

  await cart.save();

  res.json({ message: "Cart cleared" });
};