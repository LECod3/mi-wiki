import Note from "../models/Note.js";
import { sendEmail } from "../utils/nodemailer.js";

export const getNotes = async (req, res) => {
  try {
    const findNotes = await Note.find();
    res.status(200).json(findNotes);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const createNotes = async (req, res) => {
  try {
    const { title, content, tags } = req.body;
    const newNote = new Note({ title, content, tags });
    const savedNote = await newNote.save();
    await sendEmail(
      process.env.EMAIL_ADDRESS,
      "Wiki Alert!",
      `The note "${title}" has been saved.`,
    );
    res.status(201).json(savedNote);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getNote = async (req, res) => {
  try {
    const { title } = req.params;
    const getNote = await Note.findOne({ title });
    if (!getNote) {
      return res.status(404).json({ message: "La nota solicitada no existe." });
    }
    res.status(200).json(getNote);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteNote = async (req, res) => {
  try {
    const { title } = req.params;
    const deleteNote = await Note.findOneAndDelete({ title });
    if (!deleteNote) {
      return res
        .status(404)
        .json({ message: "La nota solicitada para borrar no existe" });
    }
    res.status(200).json({ message: "Nota eliminada" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateNote = async (req, res) => {
  try {
    const { title } = req.params;
    const updateData = req.body;
    const updateNote = await Note.findOneAndUpdate({ title }, updateData, {
      new: true,
    });
    if (!updateNote) {
      return res
        .status(404)
        .json({ message: "La nota solicitada para actualizar no existe" });
    }
    res.status(200).json(updateNote);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
