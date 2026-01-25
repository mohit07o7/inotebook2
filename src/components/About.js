
import React ,{useContext} from "react";
import NoteContext from "../context/notes/NoteContext";
const About = () => {
    const a = useContext(NoteContext);
    console.log("About component - context value:", a);
    return (
        <div className="container my-3">
            <p>this is about {a?.title} and its description is {a?.description}</p>
            <h1>About iNotebook</h1>
            <p>iNotebook is a secure and simple way to store your notes in the cloud.</p>
        </div>
    );
};

export default About;
