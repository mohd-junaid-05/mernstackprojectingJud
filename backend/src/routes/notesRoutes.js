import express from 'express'
import {getallnotes, createNote, updateNote, deleteNote, getnoteByid} from '../controller/notesController.js'
const router = express.Router()

router.get("/", getallnotes)
router.get("/:id", getnoteByid)
router.post("/", createNote)
router.put("/:id", updateNote)
router.delete("/:id", deleteNote)
export default router
//mernstack2323 