import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    // Ancien prix (pour afficher une promotion), optionnel
    oldPrice: {
      type: Number,
      min: 0,
    },
    // Nom de la catégorie (ex : "Bagues")
    category: {
      type: String,
      required: true,
      trim: true,
    },
    material: {
      type: String,
      enum: ["Or", "Plaqué or", "Argent", "Acier inoxydable", "Pierres naturelles"],
      default: "Plaqué or",
    },
    // Chemin ou URL de l'image
    image: {
      type: String,
      default: "/images/placeholders/product.svg",
    },
    stock: {
      type: Number,
      min: 0,
      default: 0,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);

export default Product;
