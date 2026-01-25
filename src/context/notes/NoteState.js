import React, { useState } from "react";
import NoteContext from "./NoteContext";

const NoteState = (props) => {
    const host = "http://localhost:8000";
    const notesInitial = [];
    const [notes, setNotes] = useState(notesInitial);
    
    // Get all notes
    const getNotes = async () => {
        try {
            const response = await fetch(`${host}/api/notes/fetchallnotes`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'auth-token': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjk1ZWM2NjgxZjJhMGEzZjhhZmJiYzhmIn0sImlhdCI6MTc2NzgxODg1Nn0.Wi5O3lfylfV_vwbvPmXTLCpDFzJuXum-XddjYhaRCnM'
                }
            });
            const json = await response.json();
            console.log("Fetched notes:", json);
            
            if (Array.isArray(json)) {
                setNotes(json);
            } else {
                console.error("Error:", json);
                setNotes([]);
            }
        } catch (error) {
            console.error("Error fetching notes:", error);
            setNotes([]);
        }
    };

    // Add a note
    const addNote = async (title, description, tag) => {
        console.log("addNote called with:", { title, description, tag });
        try {
            const response = await fetch(`${host}/api/notes/addnote`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'auth-token': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjk1ZWM2NjgxZjJhMGEzZjhhZmJiYzhmIn0sImlhdCI6MTc2NzgxODg1Nn0.Wi5O3lfylfV_vwbvPmXTLCpDFzJuXum-XddjYhaRCnM'
                },
                body: JSON.stringify({ title, description, tag })
            });
            const json = await response.json();
            console.log("Add note response:", json);
            
            if (response.ok && json._id) {
                setNotes(notes.concat(json));
                console.log("Note added successfully!");
            } else {
                console.error("Failed to add note:", json);
                // Show validation errors if they exist
                if (json.errors && Array.isArray(json.errors)) {
                    const errorMessages = json.errors.map(err => err.msg).join(', ');
                    alert("Validation error: " + errorMessages);
                } else {
                    alert("Failed to add note: " + (json.error || JSON.stringify(json)));
                }
            }
        } catch (error) {
            console.error("Error adding note:", error);
            alert("Error adding note: " + error.message);
        }
    }; 
    
    // Delete a note
    const deleteNote = async (id) => {
        try {
            const response = await fetch(`${host}/api/notes/deletenote/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    'auth-token': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjk1ZWM2NjgxZjJhMGEzZjhhZmJiYzhmIn0sImlhdCI6MTc2NzgxODg1Nn0.Wi5O3lfylfV_vwbvPmXTLCpDFzJuXum-XddjYhaRCnM'
                }
            });
            const json = await response.json();
            console.log("Deleted note:", json);
            
            const newNotes = notes.filter((note) => note._id !== id);
            setNotes(newNotes);
        } catch (error) {
            console.error("Error deleting note:", error);
        }
    };
    
    // Edit a note
    const editNote = async (id, title, description, tag) => {
        console.log("editNote called with:", { id, title, description, tag });
        try {
            const response = await fetch(`${host}/api/notes/updatenote/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'auth-token': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjk1ZWM2NjgxZjJhMGEzZjhhZmJiYzhmIn0sImlhdCI6MTc2NzgxODg1Nn0.Wi5O3lfylfV_vwbvPmXTLCpDFzJuXum-XddjYhaRCnM'
                },
                body: JSON.stringify({ title, description, tag })
            });
            const json = await response.json();
            console.log("Edit note response:", json);
            
            if (response.ok) {
                // Update local state
                let newNotes = JSON.parse(JSON.stringify(notes));
                for (let i = 0; i < newNotes.length; i++) {
                    const element = newNotes[i];
                    if (element._id === id) {
                        newNotes[i].title = title;
                        newNotes[i].description = description;
                        newNotes[i].tag = tag;
                        break;
                    }
                }
                setNotes(newNotes);
                console.log("Note updated successfully!");
            } else {
                console.error("Failed to update note:", json);
                alert("Failed to update note: " + (json.error || JSON.stringify(json)));
            }
        } catch (error) {
            console.error("Error editing note:", error);
            alert("Error editing note: " + error.message);
        }
    };
    
    return (
        <NoteContext.Provider value={{ notes, getNotes, addNote, deleteNote, editNote }}>
            {props.children}
        </NoteContext.Provider>
    );
};

export default NoteState;