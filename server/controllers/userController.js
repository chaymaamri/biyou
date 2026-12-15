import User from "../models/User.js";

// GET /api/users/profile  (utilisateur connecté)
export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "Utilisateur introuvable" });
    }
    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};

// PUT /api/users/profile  (utilisateur connecté)
export const updateProfile = async (req, res, next) => {
  try {
    // On accepte seulement ces champs (pas le rôle, pas le mot de passe)
    const { name, phone, address, city } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.userId,
      { name, phone, address, city },
      { returnDocument: "after", runValidators: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ message: "Utilisateur introuvable" });
    }
    res.status(200).json({ message: "Profil mis à jour", user });
  } catch (error) {
    next(error);
  }
};

// GET /api/users  (admin)
export const getUsers = async (req, res, next) => {
  try {
    const users = await User.find({ role: "customer" })
      .select("-password")
      .sort("-createdAt");
    res.status(200).json({ count: users.length, data: users });
  } catch (error) {
    next(error);
  }
};
