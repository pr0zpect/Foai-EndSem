import axios from 'axios';

export const fetchWeatherAtPosition = async (lat, lon) => {
  try {
    // Using Open-Meteo (Free, no key required)
    const response = await axios.get(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
    return response.data.current_weather;
  } catch (error) {
    console.error('Error fetching weather:', error);
    return null;
  }
};
