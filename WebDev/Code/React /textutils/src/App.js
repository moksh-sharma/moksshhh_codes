import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import './App.css';
import About from './components/About';
import Navbar from './components/Navbar';
import Textform from './components/Textform';
import React, { useState } from 'react';



function App() {
  const [mode, setmode] = useState('light'); // 'light' or 'dark'

  const toggleMode = () => {
    if (mode === 'light') {
      setmode('dark');
      document.body.style.backgroundColor = ' black';
      document.body.style.color = 'white';
    } else {
      setmode('light');
      document.body.style.backgroundColor = 'white';
      document.body.style.color = 'black';
    }
  }


  return (
    <>

      <Router>
        <Navbar title="Moksh Sharma" mode={mode} toggleMode={toggleMode} />
        <div className="container">
          <Routes>
            <Route path="/about" element={<About mode={mode} />} />
            <Route path="/" element={<Textform heading="Enter text to analyze" mode={mode} />} />
          </Routes>
        </div>
      </Router>
    </>
  );
}

export default App;

