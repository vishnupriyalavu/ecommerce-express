import { Request, Response } from "express";
import Order from "../models/Order";
import Cart from "../models/Cart";

interface AuthRequest extends Request {
  user?: any;
}

// Create Order from Cart
export const createOrder = async (req: AuthRequest, res: Response) => {
  try {
    const { shipping_address, payment_method } = req.body;

    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const order = await Order.create({
      user: req.user.id,
      items: cart.items,
      shipping_address,
      payment_method,
      order_total: cart.cart_total,
      status: "pending"
    });

    // Clear Cart after order
    cart.items = [];
    cart.cart_total = 0;
    await cart.save();

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get My Orders
export const getMyOrders = async (req: AuthRequest, res: Response) => {
  const orders = await Order.find({ user: req.user.id })
    .populate("items.product");

  res.json(orders);
};