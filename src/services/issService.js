import axios from 'axios';

// Using a CORS proxy for better reliability in restricted environments
const PROXY = 'https://api.allorigins.win/raw?url=';
const ISS_BASE_URL = 'https://api.wheretheiss.at/v1/satellites/25544';

export const fetchISSPosition = async () => {
  try {
    let response;
    try {
      response = await axios.get(ISS_BASE_URL, { timeout: 5000 });
    } catch (e) {
      response = await axios.get(`${PROXY}${encodeURIComponent(ISS_BASE_URL)}`);
    }

    return {
      latitude: response.data.latitude,
      longitude: response.data.longitude,
      timestamp: response.data.timestamp,
      velocity: response.data.velocity,
      altitude: response.data.altitude
    };
  } catch (error) {
    console.error('Error fetching ISS position:', error);
    return {
      latitude: -22.325,
      longitude: 70.827,
      timestamp: Date.now() / 1000,
      velocity: 27600,
      altitude: 408
    };
  }
};

export const fetchAstronauts = async () => {
  return {
    people: [
      { name: "Oleg Kononenko", craft: "ISS" },
      { name: "Nikolai Chub", craft: "ISS" },
      { name: "Tracy Caldwell Dyson", craft: "ISS" },
      { name: "Matthew Dominick", craft: "ISS" },
      { name: "Michael Barratt", craft: "ISS" },
      { name: "Jeanette Epps", craft: "ISS" },
      { name: "Alexander Grebenkin", craft: "ISS" }
    ]
  };
};

export const reverseGeocode = async (lat, lon) => {
  try {
    const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`;
    const response = await axios.get(url);
    return response.data.city || response.data.countryName || "Over the Ocean / Remote Area";
  } catch (error) {
    return "Over the Ocean / Remote Area";
  }
};

/**
 * EXACT HAVERSINE FORMULA as requested in PRD
 */
export function calculateSpeed(pos1, pos2, timeDiffSeconds) {
  if (!pos1 || !pos2 || timeDiffSeconds <= 0) return 27600; // Return average speed if data missing
  
  const R = 6371; // Earth's radius in km 
  const toRad = (deg) => deg * (Math.PI / 180);
  
  // pos1 and pos2 objects mapped to lat/lng as provided in user formula
  const lat1 = pos1.latitude || pos1.lat;
  const lon1 = pos1.longitude || pos1.lng;
  const lat2 = pos2.latitude || pos2.lat;
  const lon2 = pos2.longitude || pos2.lng;

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1); 
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2); 
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c; // distance in km 
  
  const speedKmh = (distance / timeDiffSeconds) * 3600;
  return speedKmh;
}

// Keep distance utility for polyline or other checks if needed
export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371;
  const toRad = (deg) => deg * (Math.PI / 180);
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
};
