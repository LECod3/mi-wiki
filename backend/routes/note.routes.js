import { Router } from "express";
import { getNotes, createNotes, getNote, updateNote, deleteNote } from "../controllers/note.controllers.js";

const router = Router();

router.get("/notes", getNotes);
router.post("/notes", createNotes);
router.get("/notes/:title", getNote);
router.delete("/notes/:title", deleteNote);
router.put("/notes/:title", updateNote);

export default router;
