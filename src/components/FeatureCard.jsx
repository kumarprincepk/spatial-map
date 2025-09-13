import React from 'react';

const FeatureCard = ({ feature, onClose }) => {

   if (!feature || !feature.properties || !feature.geometry) {
    return <div className="feature-card">No feature data available</div>;
  }
  
  return (
    <div className="feature-card" style={{color:"black"}}>
      <button className="close-button" style={{color:"black"}} onClick={onClose}>×</button>
      <h2>{feature.properties.name}</h2>
      <p>{feature.properties.description}</p>
      <div className="feature-details">
        <p><strong>Type:</strong> {feature.geometry.type}</p>
        {feature.geometry.type === 'Point' && feature.geometry.coordinates && (
          <p>
            <strong>Coordinates:</strong> 
            {feature.geometry.coordinates[1]?.toFixed(4)}, 
            {feature.geometry.coordinates[0]?.toFixed(4)}
          </p>
        )}
        {feature.properties.population && (
           <p><strong>Population:</strong> {feature.properties.population}</p>
         )}
      </div>
    </div>
  );
};

export default FeatureCard;
