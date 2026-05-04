import React from 'react';
import '../../styles/common.css';

const Loading = () => {
  return (
    <div className="loading-container">
      <div className="spinner">
        <div className="spinner-inner"></div>
      </div>
      <p>Chargement...</p>
    </div>
  );
};

export default Loading;
