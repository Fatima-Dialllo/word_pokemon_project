export interface Weather {
  temperature: number;
  description: string;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  pressure: number;
  visibility: number;
  feelsLike: number;
  icon?: string;
}

export interface WeatherResponse {
  current: {
    temperature_2m: number;
    relativehumidity_2m: number;
    windspeed_10m: number;
    weathercode: number;
  };
  current_weather: {
    temperature: number;
    windspeed: number;
    winddirection: number;
    weathercode: number;
    is_day: number;
  };
}
