import { mapWeatherCodeToType, WeatherType } from '../constants/weatherMoods';

const API_KEY = 'YOUR_API_KEY_HERE'; // Replace with your OpenWeatherMap API key
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

export interface WeatherData {
  temp: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  description: string;
  weatherType: WeatherType;
  icon: string;
  city: string;
  conditionCode: number;
}

export async function fetchWeather(lat: number, lon: number): Promise<WeatherData> {
  const url = `${BASE_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Weather API error: ${response.status}`);
  }

  const data = await response.json();
  const now = new Date();
  const isNight = now.getHours() >= 20 || now.getHours() < 6;
  const conditionCode = data.weather[0].id;

  return {
    temp: Math.round(data.main.temp),
    feelsLike: Math.round(data.main.feels_like),
    humidity: data.main.humidity,
    windSpeed: Math.round(data.wind.speed * 3.6), // m/s to km/h
    description: data.weather[0].description,
    weatherType: mapWeatherCodeToType(conditionCode, isNight),
    icon: data.weather[0].icon,
    city: data.name,
    conditionCode,
  };
}

// Fallback mock data for when API key is not set or API fails
export function getMockWeather(): WeatherData {
  const now = new Date();
  const isNight = now.getHours() >= 20 || now.getHours() < 6;

  return {
    temp: 18,
    feelsLike: 16,
    humidity: 65,
    windSpeed: 12,
    description: isNight ? 'clear sky' : 'sunny',
    weatherType: isNight ? 'night' : 'sunny',
    icon: isNight ? '01n' : '01d',
    city: 'Istanbul',
    conditionCode: 800,
  };
}

export async function getWeather(lat: number, lon: number): Promise<WeatherData> {
  if (API_KEY === 'YOUR_API_KEY_HERE') {
    return getMockWeather();
  }

  try {
    return await fetchWeather(lat, lon);
  } catch {
    return getMockWeather();
  }
}
