import React, { useState } from 'react';
import FieldDensityForm from './FieldDensityForm';
import SandReplacementForm from './SandReplacementForm';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <div className="App">
      {/* Navigation */}
      <div className="page-navigation screen-only">
        <button 
          className={`nav-btn ${currentPage === 1 ? 'active' : ''}`}
          onClick={() => setCurrentPage(1)}
        >
          Page 1: Nuclear Density Gauge
        </button>
        <button 
          className={`nav-btn ${currentPage === 2 ? 'active' : ''}`}
          onClick={() => setCurrentPage(2)}
        >
          Page 2: Sand Replacement Method
        </button>
      </div>

      {/* Render Current Form */}
      {currentPage === 1 ? <FieldDensityForm /> : <SandReplacementForm />}

      {/* Page Footer Navigation */}
      <div className="page-footer-navigation screen-only">
        {currentPage === 1 && (
          <button 
            className="footer-nav-btn next"
            onClick={() => setCurrentPage(2)}
          >
            Next: Page 2 (Sand Replacement Method) →
          </button>
        )}
        {currentPage === 2 && (
          <button 
            className="footer-nav-btn prev"
            onClick={() => setCurrentPage(1)}
          >
            ← Previous: Page 1 (Nuclear Density Gauge)
          </button>
        )}
      </div>
    </div>
  );
}

export default App;

