import { Router } from "express";
import { getNotes, createNotes, getNote, updateNote, deleteNote } from "../controllers/note.controllers.js";
import { upload } from "../middlewares/uploader.js";
import { uploadImage } from "../controllers/image.controller.js";

const router = Router();

router.get("/notes", getNotes);
router.post("/notes", createNotes);
router.get("/notes/:title", getNote);
router.delete("/notes/:title", deleteNote);
router.put("/notes/:title", updateNote);
router.post("/load-images", upload.single("image"), uploadImage);

export default router;
