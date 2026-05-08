import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import useStore from '../../context/useStore';
import { fetchISSPosition, calculateDistance, calculateSpeed, reverseGeocode } from '../../services/issService';
import toast from 'react-hot-toast';

// Custom ISS Icon
const issIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/2043/2043510.png',
  iconSize: [40, 40],
  iconAnchor: [20, 20],
  popupAnchor: [0, -20],
});

// Component to handle map centering
function ChangeView({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
}

export default function ISSMap() {
  const { 
    currentISSPosition, 
    previousPositions, 
    setISSPosition, 
    setSpeedHistory, 
    setNearestPlace 
  } = useStore();

  const updatePosition = async () => {
    try {
      const newPos = await fetchISSPosition();
      
      // Calculate speed if we have a previous position
      if (currentISSPosition) {
        const timeDelta = newPos.timestamp - currentISSPosition.timestamp;
        const speed = calculateSpeed(currentISSPosition, newPos, timeDelta);
        
        setSpeedHistory({
          time: new Date(newPos.timestamp * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          speed: Math.round(speed)
        });
      }

      setISSPosition(newPos);
      
      // Update nearest place (debounced or only on significant changes)
      const place = await reverseGeocode(newPos.latitude, newPos.longitude);
      setNearestPlace(place);
      
    } catch (error) {
      toast.error('Failed to update ISS position');
    }
  };

  useEffect(() => {
    updatePosition();
    const interval = setInterval(updatePosition, 20000); // 20 seconds polling to avoid 429
    return () => clearInterval(interval);
  }, []);

  const center = currentISSPosition 
    ? [currentISSPosition.latitude, currentISSPosition.longitude] 
    : [0, 0];

  const polylinePositions = previousPositions.map(p => [p.latitude, p.longitude]);
  if (currentISSPosition) {
    polylinePositions.push([currentISSPosition.latitude, currentISSPosition.longitude]);
  }

  return (
    <div className="h-full w-full">
      <MapContainer 
        center={center} 
        zoom={3} 
        scrollWheelZoom={true} 
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager_labels_under/{z}/{x}/{y}{r}.png"
        />
        
        {currentISSPosition && (
          <>
            <ChangeView center={center} />
            <Marker position={center} icon={issIcon}>
              <Popup>
                <div className="text-slate-900 font-bold p-2">
                  ISS MISSION STATUS<br/>
                  <span className="text-mission-red">Live Telemetry Active</span>
                </div>
              </Popup>
            </Marker>
            <Polyline 
              positions={polylinePositions} 
              color="#d9534f" 
              weight={3} 
              opacity={0.8} 
              dashArray="10, 10" 
            />
          </>
        )}
      </MapContainer>
      
      <div className="absolute bottom-6 left-6 z-[1000] flex flex-col gap-2">
        <button 
          onClick={updatePosition}
          className="bg-nebula-card/90 backdrop-blur-md p-3 rounded-xl border border-nebula-border/50 text-white hover:bg-space-600 transition-all shadow-xl"
          title="Manual Refresh"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
      </div>
    </div>
  );
}
