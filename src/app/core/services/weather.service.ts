import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Weather } from "../../shared/models";

@Injectable({
  providedIn: "root"
})
export class WeatherService {
  constructor() {}

  getWeatherByCoordinates(lat: number, lon: number): Observable<Weather> {
    // Données météo locales pour un chargement instantané
    const weatherConditions = [
      { 
        temp: 22, 
        desc: 'Ensoleillé', 
        humidity: 45, 
        windSpeed: 12, 
        windDirection: 180, 
        pressure: 1013, 
        visibility: 10, 
        feelsLike: 21 
      },
      { 
        temp: 18, 
        desc: 'Nuageux', 
        humidity: 65, 
        windSpeed: 8, 
        windDirection: 90, 
        pressure: 1010, 
        visibility: 8, 
        feelsLike: 17 
      },
      { 
        temp: 15, 
        desc: 'Pluvieux', 
        humidity: 80, 
        windSpeed: 15, 
        windDirection: 270, 
        pressure: 1008, 
        visibility: 6, 
        feelsLike: 14 
      },
      { 
        temp: 25, 
        desc: 'Très ensoleillé', 
        humidity: 35, 
        windSpeed: 5, 
        windDirection: 45, 
        pressure: 1015, 
        visibility: 12, 
        feelsLike: 26 
      },
      { 
        temp: 10, 
        desc: 'Frais', 
        humidity: 70, 
        windSpeed: 20, 
        windDirection: 135, 
        pressure: 1005, 
        visibility: 7, 
        feelsLike: 8 
      },
      { 
        temp: 30, 
        desc: 'Chaud et sec', 
        humidity: 25, 
        windSpeed: 10, 
        windDirection: 225, 
        pressure: 1012, 
        visibility: 15, 
        feelsLike: 32 
      }
    ];

    return new Observable(observer => {
      // Chargement instantané sans délai
      // Choix basé sur la latitude pour plus de réalisme
      let weatherIndex;
      if (lat > 60) weatherIndex = 3; // Frais pour les hautes latitudes
      else if (lat > 30) weatherIndex = 0; // Ensoleillé pour latitudes moyennes
      else if (lat > 0) weatherIndex = 4; // Chaud pour les tropiques
      else if (lat > -30) weatherIndex = 1; // Nuageux pour l'hémisphère sud
      else weatherIndex = 2; // Pluvieux pour les basses latitudes
      
      const selectedWeather = weatherConditions[weatherIndex];
      
      const weatherData: Weather = {
        temperature: selectedWeather.temp,
        description: selectedWeather.desc,
        humidity: selectedWeather.humidity,
        windSpeed: selectedWeather.windSpeed,
        windDirection: selectedWeather.windDirection,
        pressure: selectedWeather.pressure,
        visibility: selectedWeather.visibility,
        feelsLike: selectedWeather.feelsLike
      };
      
      observer.next(weatherData);
      observer.complete();
    });
  }

  getWeatherByCountryCode(countryCode: string): Observable<Weather> {
    // Coordonnées approximatives pour quelques pays
    const countryCoordinates: Record<string, [number, number]> = {
      'FR': [46.2276, 2.2137], // France
      'DE': [51.1657, 10.4515], // Allemagne
      'ES': [40.4637, -3.7492], // Espagne
      'IT': [41.8719, 12.5674], // Italie
      'US': [37.0902, -95.7129], // États-Unis
      'CA': [56.1304, -106.3468], // Canada
      'BR': [-14.2350, -51.9253], // Brésil
      'JP': [36.2048, 138.2529], // Japon
      'CN': [35.8617, 104.1954], // Chine
      'AU': [-25.2744, 133.7751], // Australie
      'ZA': [-30.5595, 22.9375], // Afrique du Sud
      'EG': [26.8206, 30.8025], // Égypte
      'NG': [9.0820, 8.6753], // Nigéria
      'IN': [20.5937, 78.9629], // Inde
      'MX': [23.6345, -102.5528] // Mexique
    };

    const coords = countryCoordinates[countryCode] || [48.8566, 2.3522]; // Paris par défaut
    return this.getWeatherByCoordinates(coords[0], coords[1]);
  }
}
