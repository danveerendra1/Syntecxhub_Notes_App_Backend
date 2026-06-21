const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  createNote,
  getMyNotes,
  getSingleNote,
  updateNote,
deleteNote,
    archiveNote,
} = require("../controllers/noteController");

router.post("/", authMiddleware, createNote);
router.get("/", authMiddleware, getMyNotes);
router.get("/:id", authMiddleware, getSingleNote);
router.put("/:id", authMiddleware, updateNote);
router.delete("/:id", authMiddleware, deleteNote);
router.patch("/:id/archive", authMiddleware, archiveNote);
module.exports = router;