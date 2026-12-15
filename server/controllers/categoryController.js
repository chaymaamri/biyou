import Category from "../models/Category.js";
import Product from "../models/Product.js";

// GET /api/categories
export const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find().sort("name");
    res.status(200).json(categories);
  } catch (error) {
    next(error);
  }
};

// POST /api/categories  (admin)
export const createCategory = async (req, res, next) => {
  try {
    const category = await Category.create(req.body);
    res.status(201).json({ message: "Catégorie créée", data: category });
  } catch (error) {
    next(error);
  }
};

// PUT /api/categories/:id  (admin)
export const updateCategory = async (req, res, next) => {
  try {
    const oldCategory = await Category.findById(req.params.id);
    if (!oldCategory) {
      return res.status(404).json({ message: "Catégorie introuvable" });
    }

    const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });

    // Si le nom change, on met aussi à jour les produits de cette catégorie
    if (oldCategory.name !== category.name) {
      await Product.updateMany({ category: oldCategory.name }, { category: category.name });
    }

    res.status(200).json({ message: "Catégorie modifiée", data: category });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/categories/:id  (admin)
export const deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: "Catégorie introuvable" });
    }

    // On refuse de supprimer une catégorie qui contient encore des produits
    const count = await Product.countDocuments({ category: category.name });
    if (count > 0) {
      return res.status(409).json({
        message: `Impossible : ${count} produit(s) utilisent cette catégorie`,
      });
    }

    await category.deleteOne();
    res.status(200).json({ message: "Catégorie supprimée" });
  } catch (error) {
    next(error);
  }
};
