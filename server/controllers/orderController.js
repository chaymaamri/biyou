import Order from "../models/Order.js";
import Product from "../models/Product.js";
import User from "../models/User.js";
import Message from "../models/Message.js";

const SHIPPING_FEE = 8; // frais de livraison en DT
const FREE_SHIPPING_FROM = 150; // livraison gratuite à partir de 150 DT

// POST /api/orders  (client connecté)
export const createOrder = async (req, res, next) => {
  try {
    const { items, fullName, phone, address, city, note } = req.body;

    // 1. Vérifier chaque produit et le stock.
    //    Les prix viennent de la base de données, jamais du navigateur.
    const orderItems = [];
    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) {
        return res.status(404).json({ message: "Un produit du panier n'existe plus" });
      }
      if (product.stock < item.quantity) {
        return res.status(400).json({
          message: `Stock insuffisant pour "${product.name}" (reste ${product.stock})`,
        });
      }
      orderItems.push({
        product: product._id,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
      });
    }

    // 2. Calculer les totaux
    let subtotal = 0;
    for (const item of orderItems) {
      subtotal += item.price * item.quantity;
    }
    const shippingFee = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
    const total = subtotal + shippingFee;

    // 3. Diminuer le stock
    for (const item of orderItems) {
      await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } });
    }

    // 4. Enregistrer la commande
    const order = await Order.create({
      user: req.user.userId,
      items: orderItems,
      fullName,
      phone,
      address,
      city,
      note,
      subtotal,
      shippingFee,
      total,
    });

    res.status(201).json({ message: "Commande enregistrée", data: order });
  } catch (error) {
    next(error);
  }
};

// GET /api/orders/mine  (client connecté)
export const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user.userId }).sort("-createdAt");
    res.status(200).json(orders);
  } catch (error) {
    next(error);
  }
};

// GET /api/orders/:id  (le propriétaire de la commande ou l'admin)
export const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: "Commande introuvable" });
    }

    const isOwner = order.user.toString() === req.user.userId;
    if (!isOwner && req.user.role !== "admin") {
      return res.status(403).json({ message: "Access forbidden" });
    }

    res.status(200).json(order);
  } catch (error) {
    next(error);
  }
};

// GET /api/orders  (admin) : ?status=en attente
export const getOrders = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status) {
      filter.status = req.query.status;
    }
    const orders = await Order.find(filter).sort("-createdAt");
    res.status(200).json({ count: orders.length, data: orders });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/orders/:id/status  (admin)
export const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: "Commande introuvable" });
    }
    if (order.status === "annulée") {
      return res.status(400).json({ message: "Cette commande est déjà annulée" });
    }

    // Si la commande est annulée, on remet les produits en stock
    if (status === "annulée") {
      for (const item of order.items) {
        await Product.findByIdAndUpdate(item.product, { $inc: { stock: item.quantity } });
      }
    }

    order.status = status;
    await order.save();

    res.status(200).json({ message: "Statut mis à jour", data: order });
  } catch (error) {
    next(error);
  }
};

// GET /api/orders/stats  (admin) : chiffres du tableau de bord
export const getStats = async (req, res, next) => {
  try {
    const totalOrders = await Order.countDocuments();
    const pendingOrders = await Order.countDocuments({ status: "en attente" });
    const totalProducts = await Product.countDocuments();
    const outOfStock = await Product.countDocuments({ stock: 0 });
    const totalCustomers = await User.countDocuments({ role: "customer" });
    const totalMessages = await Message.countDocuments();

    // Chiffre d'affaires : somme des commandes non annulées
    const orders = await Order.find({ status: { $ne: "annulée" } });
    let revenue = 0;
    for (const order of orders) {
      revenue += order.total;
    }

    res.status(200).json({
      totalOrders,
      pendingOrders,
      totalProducts,
      outOfStock,
      totalCustomers,
      totalMessages,
      revenue,
    });
  } catch (error) {
    next(error);
  }
};
