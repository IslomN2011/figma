import React from 'react';
import './HomeworkBlock.css'; // CSS faylini ulash

const HomeworkBlock = () => {
  return (
    <div className="homework-container">
      {/* Chap tarafdagi matnlar qismi */}
      <div className="content-side">
        <h1 className="title">Confusing homework?</h1>
        <p className="subtitle">Get expert help with any course or subject</p>
        <button 
          className="btn-get-help" 
          onClick={() => alert("Tugma bosildi!")}
        >
          Get Help
        </button>
      </div>
      
     

    </div>
  );
};

export default HomeworkBlock;
