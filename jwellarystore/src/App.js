// App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navarathnastore from './Component/Navarathnastore';
import Homepage from './Component/Homepage';

function App() {
  return (
    <Router>
      <Navarathnastore />
      <Routes>
        <Route path="/" element={<Homepage />} />
      </Routes>
    </Router>
  );
}

export default App;
