import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import NoteState from './context/notes/NoteState';
import Login from './components/Login';
import Signup from './components/Signup';
import { useState, useEffect } from 'react';


function App() {
  const [mode, setMode] = useState(() => {
    // Initialize mode from localStorage or default to 'light'
    return localStorage.getItem('theme') || 'light';
  });

  useEffect(() => {
    // Apply the saved theme on initial load
    if (mode === 'dark') {
      document.body.style.backgroundColor = '#212529';
      document.body.style.color = 'white';
    } else {
      document.body.style.backgroundColor = 'white';
      document.body.style.color = 'black';
    }
  }, [mode]);

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      localStorage.setItem('theme', 'dark');
      document.body.style.backgroundColor = '#212529';
      document.body.style.color = 'white';
    } else {
      setMode('light');
      localStorage.setItem('theme', 'light');
      document.body.style.backgroundColor = 'white';
      document.body.style.color = 'black';
    }
  };

  return (
    <NoteState>
    <Router>
      <Navbar mode={mode} toggleMode={toggleMode} />
      <div className="container">
        <Routes>
          <Route exact path="/" element={<Home />} />
          <Route exact path="/about" element={<About />} />
          <Route exact path="/login" to="/login" element={<Login />} />
          <Route exact path="/signup" element={<Signup/>} />
        </Routes>
      </div>
    </Router>
    </NoteState>
  );
}

export default App;
