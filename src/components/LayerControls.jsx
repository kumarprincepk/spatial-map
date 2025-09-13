import React from 'react';

const LayerControls = ({ activeLayers, toggleLayer }) => {
  return (
    <div className="layer-controls">
      <label>
        <input
          type="checkbox"
          checked={activeLayers.points}
          onChange={() => toggleLayer('points')}
        />
        Show Points
      </label>
      <label>
        <input
          type="checkbox"
          checked={activeLayers.polygons}
          onChange={() => toggleLayer('polygons')}
        />
        Show Polygons
      </label>
    </div>
  );
};

export default LayerControls;