import React, { useState, useEffect } from "react";
import MapContainer from "./components/MapContainer.jsx";
import FeatureCard from "./components/FeatureCard.jsx";
import LayerControls from "./components/LayerControls.jsx";
import "./App.css";

const samplePointData = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: {
        name: "Mumbai",
        description: "Financial capital of India",
        population: "20M"
      },
      geometry: { type: "Point", coordinates: [72.8777, 19.076] }
    },
    {
      type: "Feature",
      properties: {
        name: "Delhi",
        description: "Capital city of India",
        population: "18M"
      },
      geometry: { type: "Point", coordinates: [77.1025, 28.7041] }
    },
    {
      type: "Feature",
      properties: {
        name: "Bangalore",
        description: "IT hub of India",
        population: "12M"
      },
      geometry: { type: "Point", coordinates: [77.5946, 12.9716] }
    },
    {
      type: "Feature",
      properties: {
        name: "Chennai",
        description: "Cultural hub of South India",
        population: "10M"
      },
      geometry: { type: "Point", coordinates: [80.2707, 13.0827] }
    },
    {
      type: "Feature",
      properties: {
        name: "Kolkata",
        description: "City of Joy",
        population: "15M"
      },
      geometry: { type: "Point", coordinates: [88.3639, 22.5726] }
    }
  ]
};


const samplePolygonData = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: {
        name: "Maharashtra",
        description: "Western state of India",
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [72.609, 15.8977],
            [80.8973, 15.8977],
            [80.8973, 22.0289],
            [72.609, 22.0289],
            [72.609, 15.8977],
          ],
        ],
      },
    },
  ],
};

function App() {
  const [selectedFeature, setSelectedFeature] = useState(null);
  const [activeLayers, setActiveLayers] = useState({
    points: true,
    polygons: true,
  });

  const handleFeatureClick = (feature) => {
    setSelectedFeature(feature);
    // Log to verify feature data is being passed
    console.log("Selected feature:", feature);
  };

  const toggleLayer = (layer) => {
    setActiveLayers((prev) => ({
      ...prev,
      [layer]: !prev[layer],
    }));
  };

  console.log("selectedFeature", selectedFeature)
  return (
    <div className="App">
      <header className="App-header">
        <h1>Indian Cities Visualization</h1>
        <LayerControls activeLayers={activeLayers} toggleLayer={toggleLayer} />
      </header>
      <div className="main-content">
        <MapContainer
          pointData={activeLayers.points ? samplePointData : null}
          polygonData={activeLayers.polygons ? samplePolygonData : null}
          onFeatureClick={handleFeatureClick}
        />
        {selectedFeature && (
          <FeatureCard
            feature={selectedFeature}
            onClose={() => setSelectedFeature(null)}
          />
        )}
      </div>
    </div>
  );
}

export default App;
