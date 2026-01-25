import React from 'react';
import { Notes } from './Notes';
import { AddNote } from './AddNote';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();

    useEffect(() => {
        if (!localStorage.getItem('token')) {
            navigate('/login');
        }
    }, [navigate]);

    return (
        <div className="container my-3">
            <AddNote />
            <Notes />
        </div>
    );
};

export default Home;
