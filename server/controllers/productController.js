import Product from "../models/Product.js";

// GET /api/products
// Filtres : ?category=Bagues&minPrice=50&maxPrice=200&material=Argent&search=collier&featured=true
// Tri : ?sort=price  ou  ?sort=-price  ou  ?sort=-createdAt
// Pagination : ?page=1&limit=12
export const getProducts = async (req, res, next) => {
  try {
    const { category, material, minPrice, maxPrice, search, featured, sort } = req.query;

    // 1. Construire le filtre
    const filter = {};

    if (category) {
      filter.category = category;
    }
    if (material) {
      filter.material = material;
    }
    if (featured === "true") {
      filter.isFeatured = true;
    }
    if (search) {
      filter.name = { $regex: search, $options: "i" }; // recherche sans tenir compte des majuscules
    }
    if (minPrice !== undefined || maxPrice !== undefined) {
      filter.price = {};
      if (minPrice !== undefined) {
        filter.price.$gte = Number(minPrice);
      }
      if (maxPrice !== undefined) {
        filter.price.$lte = Number(maxPrice);
      }
    }

    // 2. Pagination
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(Number(req.query.limit) || 12, 1), 100);
    const skip = (page - 1) * limit;

    // 3. Tri (seulement les champs autorisés)
    const allowedSorts = ["price", "-price", "name", "-name", "createdAt", "-createdAt"];
    const sortBy = allowedSorts.includes(sort) ? sort : "-createdAt";

    const products = await Product.find(filter).sort(sortBy).skip(skip).limit(limit);
    const totalProducts = await Product.countDocuments(filter);

    res.status(200).json({
      page,
      limit,
      totalProducts,
      totalPages: Math.ceil(totalProducts / limit),
      data: products,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/products/:id
export const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Produit introuvable" });
    }
    res.status(200).json(product);
  } catch (error) {
    next(error);
  }
};

// POST /api/products  (admin)
export const createProduct = async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({ message: "Produit créé", data: product });
  } catch (error) {
    next(error);
  }
};

// PUT /api/products/:id  (admin) : modification complète
export const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!product) {
      return res.status(404).json({ message: "Produit introuvable" });
    }
    res.status(200).json({ message: "Produit modifié", data: product });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/products/:id  (admin) : modification partielle (ex : seulement le stock)
export const patchProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { returnDocument: "after", runValidators: true }
    );
    if (!product) {
      return res.status(404).json({ message: "Produit introuvable" });
    }
    res.status(200).json({ message: "Produit modifié", data: product });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/products/:id  (admin)
export const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Produit introuvable" });
    }
    res.status(200).json({ message: "Produit supprimé" });
  } catch (error) {
    next(error);
  }
};
