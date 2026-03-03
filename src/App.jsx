import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Main from './components/Main';
import NewsDetail from './components/NewsDetail';
import './index.css';

const App = () => {
  return (
    <Router>
      <div className="app-container">
        <Header />
        
        <Routes>
          <Route path="/" element={<Navigate to="/news" replace />} />

          <Route path="/news" element={<Main />} />    
          <Route path="/news/:id" element={<NewsDetail />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App;
