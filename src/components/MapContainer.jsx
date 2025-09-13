import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const MapContainer = ({ pointData, polygonData, onFeatureClick }) => {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const layersRef = useRef({
    points: L.layerGroup(),
    polygons: L.layerGroup()
  });

 useEffect(() => {
  mapInstance.current = L.map(mapRef.current).setView([23.2599, 77.4126], 5); // centered India

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(mapInstance.current);

     // Map event: click
     mapInstance.current.on("click", (e) => {
       onFeatureClick({
         properties: { name: "Clicked Location", description: "User clicked on map" },
         geometry: { type: "Point", coordinates: [e.latlng.lng, e.latlng.lat] }
       });
     });

  layersRef.current.points.addTo(mapInstance.current);
  layersRef.current.polygons.addTo(mapInstance.current);

    
    // Clean up on unmount
    return () => {
      mapInstance.current.remove();
    };
  }, []);

  useEffect(() => {
    // Clear existing layers
    layersRef.current.points.clearLayers();
    layersRef.current.polygons.clearLayers();

    // Add point data
    if (pointData && pointData.features) {
      pointData.features.forEach(feature => {
        if (feature.geometry.type === 'Point') {
          const marker = L.marker([
            feature.geometry.coordinates[1],
            feature.geometry.coordinates[0]
          ]);
          
          marker.bindPopup(`
            <strong>${feature.properties.name}</strong><br>
            ${feature.properties.description}
          `);
          
          marker.on('click', () => {
          onFeatureClick({
            type: "Feature",
            properties: feature.properties,
            geometry: feature.geometry
          });
        });
          
          marker.addTo(layersRef.current.points);
        }
      });
    }

    // Add polygon data
    if (polygonData && polygonData.features) {
      polygonData.features.forEach(feature => {
        if (feature.geometry.type === 'Polygon') {
          // Convert coordinates to LatLng format
          const latLngs = feature.geometry.coordinates[0].map(coord => 
            L.latLng(coord[1], coord[0])
          );
          
          const polygon = L.polygon(latLngs, { color: 'blue', fillOpacity: 0.1 });
          
          polygon.bindPopup(`
            <strong>${feature.properties.name}</strong><br>
            ${feature.properties.description}
          `);
          
          polygon.on('click', () => {
          onFeatureClick({
            type: "Feature",
            properties: feature.properties,
            geometry: feature.geometry
          });
        });

          
          polygon.addTo(layersRef.current.polygons);
        }
      });
    }
  }, [pointData, polygonData, onFeatureClick]);

  return <div ref={mapRef} className="map-container" />;
};

export default MapContainer;
