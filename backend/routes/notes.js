const express = require('express');
const router = express.Router();
const fetchuser = require('../middleware/fetchuser');
const Notes = require('../models/Notes');
const { body, validationResult } = require('express-validator');

console.log('Notes routes module loaded');

//Route 1: Get all the notes using: GET "/api/notes/fetchallnotes". Login required
router.get('/fetchallnotes', fetchuser, async (req, res) => {
    try {
        console.log('Fetching notes for user:', req.user.id);
        const notes = await Notes.find({user: req.user.id});
        console.log('Found notes:', notes.length);
        res.json(notes);
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
});
//Route 2: Add a new note using: POST "/api/notes/addnote". Login required
router.post('/addnote', fetchuser, [
    body('title', 'Enter a valid title').isLength({ min: 3 }),
    body('description', 'Description must be at least 5 characters').isLength({ min: 5 })
], async (req, res) => {
    console.log('addnote route hit');
    console.log('User ID:', req.user.id);
    console.log('Request body:', req.body);
    try {
        const { title, description, tag } = req.body;

        // If there are errors, return Bad request and the errors
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            console.log('Validation errors:', errors.array());
            return res.status(400).json({ errors: errors.array() });
        }

        const note = new Notes({
            title,
            description,
            tag,
            user: req.user.id
        });
        console.log('Note to be saved:', note);
        console.log('Note.user field:', note.user);
        const savedNote = await note.save();
        console.log('Note saved successfully:', savedNote._id);
        console.log('Saved note user field:', savedNote.user);
        console.log('Full saved note:', JSON.stringify(savedNote));

        res.json(savedNote);
    } catch (error) {
        console.error('Error in addnote:', error.message);
        res.status(500).send("Internal Server Error");
    }
});

//Route 3: Update an existing note using: PUT "/api/notes/updatenote/:id". Login required
router.put('/updatenote/:id', fetchuser, async (req, res) => {
    try {
        const { title, description, tag } = req.body;
        console.log('Update request for note ID:', req.params.id);

        // Create a newNote object
        const newNote = {};
        if (title) { newNote.title = title; }
        if (description) { newNote.description = description; }
        if (tag) { newNote.tag = tag; }

        // Find the note to be updated and update it
        let note = await Notes.findById(req.params.id);
        if (!note) {
            console.log('Note not found');
            return res.status(404).send("Not Found");
        }

        // Allow update only if user owns this note
        if (note.user && note.user.toString() !== req.user.id) {
            console.log('User not authorized to update this note');
            return res.status(401).send("Not Allowed");
        }

        note = await Notes.findByIdAndUpdate(req.params.id, { $set: newNote }, { new: true });
        res.json(note);
    } catch (error) {
        console.error('Update note error:', error);
        res.status(500).send("Internal Server Error: " + error.message);
    }
});

//Route 4: Delete an existing note using: DELETE "/api/notes/deletenote/:id". Login required
router.delete('/deletenote/:id', fetchuser, async (req, res) => {
    try {
        // Find the note to be deleted and delete it
        let note = await Notes.findById(req.params.id);
        if (!note) {
            return res.status(404).send("Not Found");
        }

        // Allow deletion only if user owns this note
        if (note.user && note.user.toString() !== req.user.id) {
            return res.status(401).send("Not Allowed");
        }

        note = await Notes.findByIdAndDelete(req.params.id);
        res.json({ "Success": "Note has been deleted", note: note });
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
});

module.exports = router;