import Note from "../models/Note.js"

export const getallnotes = async (req,res) => {
    try {
        const notes = await Note.find().sort({createdAt: -1})
        res.status(200).json(notes)
    } catch (error) {
        console.error("Error in GEtALLnotes :", error)
        res.status(500).json({message: "Internal server error"})
    }
}

export const createNote = async (req,res) => {
    try {
        const {title, content} = req.body 
        console.log(title, content)
        const newNote = new Note({title, content})
        await newNote.save()

        res.status(201).json({message: "Note created successfully"})
    } catch (error) {
        console.error("Error in createNote :", error)
        res.status(500).json({message: "Internal server error"})
    }
}

export const updateNote = async (req,res) => {
    try {
        const { title, content} = req.body 
        const {id} = req.params
       const updatedNote =  await Note.findByIdAndUpdate(id,{title, content}, {new: true})
       if (!updateNote) return res.status(404).json({message: "Note not Found"});

        res.status(200).json({message: "Note updated successfully"})
    } catch (error) {
        console.error("Error in updateNote :", error)
        res.status(500).json({message: " in updade Internal server error"})
    }
}

export const deleteNote = async (req,res) => {
    try {
        const {id} = req.params
        await Note.findByIdAndDelete(id)

        res.status(200).json({message: "Note Deleted successfully"})
    } catch (error) {
        console.error("Error in inDelete :", error)
        res.status(500).json({message: "Internal server in Delete error"})
    }
}


export const getnoteByid = async (req,res) => {
    try {
        const {id} = req.params
        const singleNote = await Note.findById(id)

        res.status(200).json(singleNote)
    } catch (error) {
        console.error("Error in getnoteByid :", error)
        res.status(500).json({message: "Internal server in getnoteByid error"})
    }
}