import Message from "../models/Message.js";

// POST /api/messages  (public : formulaire de contact)
export const createMessage = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;
    const newMessage = await Message.create({ name, email, subject, message });
    res.status(201).json({ message: "Message envoyé, merci !", data: newMessage });
  } catch (error) {
    next(error);
  }
};

// GET /api/messages  (admin)
export const getMessages = async (req, res, next) => {
  try {
    const messages = await Message.find().sort("-createdAt");
    res.status(200).json(messages);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/messages/:id  (admin)
export const deleteMessage = async (req, res, next) => {
  try {
    const message = await Message.findByIdAndDelete(req.params.id);
    if (!message) {
      return res.status(404).json({ message: "Message introuvable" });
    }
    res.status(200).json({ message: "Message supprimé" });
  } catch (error) {
    next(error);
  }
};
