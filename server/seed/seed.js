// Remplit la base de données avec des catégories, des produits et le compte administrateur.
// Lancer avec : npm run seed
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import connectDB from "../config/database.js";
import Category from "../models/Category.js";
import Product from "../models/Product.js";
import User from "../models/User.js";
import { categories, products } from "./data.js";

dotenv.config();

const seed = async () => {
  await connectDB();

  // 1. Vider les catégories et les produits
  await Category.deleteMany();
  await Product.deleteMany();

  // 2. Insérer les données de démonstration
  await Category.insertMany(categories);
  await Product.insertMany(products);
  console.log(`${categories.length} catégories et ${products.length} produits ajoutés`);

  // 3. Créer le compte admin (le rôle admin n'est jamais donné à l'inscription)
  const email = process.env.ADMIN_EMAIL;
  const existingAdmin = await User.findOne({ email });
  if (existingAdmin) {
    console.log(`Admin déjà existant : ${email}`);
  } else {
    const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
    await User.create({ name: "Admin BIYOU", email, password: hashedPassword, role: "admin" });
    console.log(`Admin créé : ${email}`);
  }

  await mongoose.disconnect();
};

seed();
