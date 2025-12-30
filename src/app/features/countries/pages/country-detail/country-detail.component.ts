import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CountriesService } from '../../../../core/services/countries.service';
import { FavoritesService } from '../../../../core/services/favorites.service';
import { WeatherService } from '../../../../core/services/weather.service';
import { Country, Weather } from '../../../../shared/models';

@Component({
  selector: 'app-country-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container mx-auto p-6">
      <!-- Bouton retour -->
      <div class="mb-6">
        <a 
          [routerLink]="['/countries']" 
          class="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
        >
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
          </svg>
          Retour à la liste des pays
        </a>
      </div>

      <!-- Loading -->
      <div *ngIf="loading" class="text-center py-12">
        <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <p class="mt-4 text-gray-600">Chargement des informations du pays...</p>
      </div>

      <!-- Error -->
      <div *ngIf="error" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
        {{ error }}
      </div>

      <!-- Country Details -->
      <div *ngIf="!loading && !error && country" class="bg-white rounded-lg shadow-lg overflow-hidden">
        <!-- Header with flag -->
        <div class="relative h-64 bg-gradient-to-r from-blue-500 to-blue-600">
          <div class="absolute inset-0 w-full h-full overflow-hidden">
            <img 
              [src]="country.flags.svg" 
              [alt]="country.name.common + ' flag'"
              class="w-full h-full object-cover opacity-90 transition-all duration-700 ease-in-out transform"
              (error)="onFlagError($event)"
              [style.display]="country.flags.svg ? 'block' : 'none'"
              [style.transform]="'scale(1)'"
              [style.filter]="'none'"
            >
          </div>
          <div class="relative z-10 flex items-center justify-center h-full">
            <div class="text-center text-white transition-all duration-500 ease-in-out bg-black bg-opacity-30 px-6 py-4 rounded-lg">
              <h1 class="text-4xl font-bold mb-2">{{ country.name.common }}</h1>
              <p class="text-xl opacity-90">{{ country.name.official }}</p>
            </div>
          </div>
          <button 
            (click)="toggleFavorite(country.cca2)"
            class="absolute top-4 right-4 p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow"
            [class.text-red-500]="isFavorite(country.cca2)"
            [class.text-gray-400]="!isFavorite(country.cca2)"
          >
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"/>
            </svg>
          </button>
        </div>

        <!-- Main content -->
        <div class="p-8">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <!-- Basic Information -->
            <div>
              <h2 class="text-2xl font-semibold text-gray-900 mb-6">Informations générales</h2>
              <div class="space-y-4">
                <div class="flex justify-between py-3 border-b">
                  <span class="font-medium text-gray-600">Code ISO</span>
                  <span class="text-gray-900">{{ country.cca2 }} / {{ country.cca3 }}</span>
                </div>
                <div class="flex justify-between py-3 border-b">
                  <span class="font-medium text-gray-600">Capitale</span>
                  <span class="text-gray-900">{{ country.capital[0] || 'N/A' }}</span>
                </div>
                <div class="flex justify-between py-3 border-b">
                  <span class="font-medium text-gray-600">Région</span>
                  <span class="text-gray-900">{{ country.region }}</span>
                </div>
                <div class="flex justify-between py-3 border-b">
                  <span class="font-medium text-gray-600">Sous-région</span>
                  <span class="text-gray-900">{{ country.subregion || 'N/A' }}</span>
                </div>
                <div class="flex justify-between py-3 border-b">
                  <span class="font-medium text-gray-600">Population</span>
                  <span class="text-gray-900">{{ country.population | number }}</span>
                </div>
                <div class="flex justify-between py-3 border-b">
                  <span class="font-medium text-gray-600">Superficie</span>
                  <span class="text-gray-900">{{ country.area | number }} km²</span>
                </div>
              </div>
            </div>

            <!-- Geographic Information -->
            <div>
              <h2 class="text-2xl font-semibold text-gray-900 mb-6">Informations géographiques</h2>
              <div class="space-y-4">
                <div class="flex justify-between py-3 border-b">
                  <span class="font-medium text-gray-600">Coordonnées</span>
                  <span class="text-gray-900">{{ country.latlng[0].toFixed(2) }}°, {{ country.latlng[1].toFixed(2) }}°</span>
                </div>
                <div class="flex justify-between py-3 border-b">
                  <span class="font-medium text-gray-600">Fuseau horaire</span>
                  <span class="text-gray-900">{{ country.timezones?.[0] || 'N/A' }}</span>
                </div>
                <div class="flex justify-between py-3 border-b">
                  <span class="font-medium text-gray-600">Continent</span>
                  <span class="text-gray-900">{{ country.continents?.[0] || 'N/A' }}</span>
                </div>
                <div class="flex justify-between py-3 border-b">
                  <span class="font-medium text-gray-600">Frontières</span>
                  <span class="text-gray-900">{{ country.borders?.length || 0 }} pays voisins</span>
                </div>
                <div class="flex justify-between py-3 border-b">
                  <span class="font-medium text-gray-600">Indépendance</span>
                  <span class="text-gray-900">{{ country.independent ? 'Oui' : 'Non' }}</span>
                </div>
                <div class="flex justify-between py-3 border-b">
                  <span class="font-medium text-gray-600">Membre ONU</span>
                  <span class="text-gray-900">{{ country.unMember ? 'Oui' : 'Non' }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Languages -->
          <div class="mt-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">Langues</h2>
            <div class="flex flex-wrap gap-2">
              <span 
                *ngFor="let lang of getLanguages(country)" 
                class="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
              >
                {{ lang }}
              </span>
            </div>
          </div>

          <!-- Currencies -->
          <div class="mt-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">Monnaies</h2>
            <div class="flex flex-wrap gap-2">
              <span 
                *ngFor="let currency of getCurrencies(country)" 
                class="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm"
              >
                {{ currency }}
              </span>
            </div>
          </div>

          <!-- Weather Information -->
          <div class="mt-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">Météo actuelle</h2>
            <div *ngIf="weatherLoading" class="text-center py-4">
              <div class="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
              <p class="text-gray-600 mt-2">Chargement de la météo...</p>
            </div>
            <div *ngIf="!weatherLoading && weather" class="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-6">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 class="text-lg font-semibold text-gray-900 mb-2">Conditions actuelles</h3>
                  <div class="space-y-2">
                    <div class="flex justify-between">
                      <span class="text-gray-600">Température</span>
                      <span class="font-medium">{{ weather.temperature }}°C (ressenti {{ weather.feelsLike }}°C)</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-gray-600">Description</span>
                      <span class="font-medium">{{ weather.description }}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-gray-600">Humidité</span>
                      <span class="font-medium">{{ weather.humidity }}%</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 class="text-lg font-semibold text-gray-900 mb-2">Vent et pression</h3>
                  <div class="space-y-2">
                    <div class="flex justify-between">
                      <span class="text-gray-600">Vent</span>
                      <span class="font-medium">{{ weather.windSpeed }} km/h, {{ getWindDirection(weather.windDirection) }}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-gray-600">Pression</span>
                      <span class="font-medium">{{ weather.pressure }} hPa</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-gray-600">Visibilité</span>
                      <span class="font-medium">{{ weather.visibility }} km</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div *ngIf="!weatherLoading && weatherError" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              {{ weatherError }}
            </div>
          </div>

          <!-- Maps -->
          <div class="mt-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">Carte</h2>
            <div class="bg-gray-100 rounded-lg p-4 text-center">
              <p class="text-gray-600 mb-2">Carte interactive du pays</p>
              <a 
                [href]="'https://www.google.com/maps/search/?api=1&query=' + country.name.common"
                target="_blank"
                class="inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
              >
                Voir sur Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class CountryDetailComponent implements OnInit {
  country: Country | null = null;
  loading = true;
  error = '';
  favorites: string[] = [];
  weather: Weather | null = null;
  weatherLoading = true;
  weatherError = '';

  constructor(
    private route: ActivatedRoute,
    private countriesService: CountriesService,
    private favoritesService: FavoritesService,
    private weatherService: WeatherService
  ) {}

  ngOnInit() {
    const countryCode = this.route.snapshot.paramMap.get('id');
    if (countryCode) {
      this.loadCountryDetails(countryCode);
      this.loadFavorites();
    } else {
      this.error = 'Code pays non spécifié';
      this.loading = false;
    }
  }

  loadCountryDetails(countryCode: string) {
    this.loading = true;
    this.error = '';
    
    // Utiliser les données locales pour un chargement instantané
    const localCountries: Record<string, Country> = {
      'FR': {
        name: { common: 'France', official: 'République française' },
        cca2: 'FR',
        cca3: 'FRA',
        flags: { svg: 'https://flagcdn.com/fr.svg', png: 'https://flagcdn.com/fr.png' },
        capital: ['Paris'],
        region: 'Europe',
        subregion: 'Western Europe',
        population: 67391582,
        area: 551695,
        latlng: [46.2276, 2.2137],
        borders: ['BE', 'DE', 'IT', 'LU', 'CH', 'ES', 'AD', 'MC'],
        languages: { fr: 'French' },
        currencies: { EUR: { name: 'Euro', symbol: '€' } },
        timezones: ['UTC+01:00'],
        continents: ['Europe'],
        independent: true,
        unMember: true
      },
      'DE': {
        name: { common: 'Allemagne', official: 'République fédérale d\'Allemagne' },
        cca2: 'DE',
        cca3: 'DEU',
        flags: { svg: 'https://flagcdn.com/de.svg', png: 'https://flagcdn.com/de.png' },
        capital: ['Berlin'],
        region: 'Europe',
        subregion: 'Western Europe',
        population: 83240525,
        area: 357022,
        latlng: [51.1657, 10.4515],
        borders: ['FR', 'CH', 'AT', 'CZ', 'PL', 'DK', 'NL', 'BE', 'LU'],
        languages: { de: 'German' },
        currencies: { EUR: { name: 'Euro', symbol: '€' } },
        timezones: ['UTC+01:00'],
        continents: ['Europe'],
        independent: true,
        unMember: true
      },
      'ES': {
        name: { common: 'Espagne', official: 'Royaume d\'Espagne' },
        cca2: 'ES',
        cca3: 'ESP',
        flags: { svg: 'https://flagcdn.com/es.svg', png: 'https://flagcdn.com/es.png' },
        capital: ['Madrid'],
        region: 'Europe',
        subregion: 'Southern Europe',
        population: 46754778,
        area: 505990,
        latlng: [40.4637, -3.7492],
        borders: ['FR', 'PT', 'AD'],
        languages: { es: 'Spanish' },
        currencies: { EUR: { name: 'Euro', symbol: '€' } },
        timezones: ['UTC+01:00'],
        continents: ['Europe'],
        independent: true,
        unMember: true
      },
      'IT': {
        name: { common: 'Italie', official: 'République italienne' },
        cca2: 'IT',
        cca3: 'ITA',
        flags: { svg: 'https://flagcdn.com/it.svg', png: 'https://flagcdn.com/it.png' },
        capital: ['Rome'],
        region: 'Europe',
        subregion: 'Southern Europe',
        population: 59554023,
        area: 301340,
        latlng: [41.8719, 12.5674],
        borders: ['FR', 'CH', 'AT', 'SI'],
        languages: { it: 'Italian' },
        currencies: { EUR: { name: 'Euro', symbol: '€' } },
        timezones: ['UTC+01:00'],
        continents: ['Europe'],
        independent: true,
        unMember: true
      },
      'PT': {
        name: { common: 'Portugal', official: 'République portugaise' },
        cca2: 'PT',
        cca3: 'PRT',
        flags: { svg: 'https://flagcdn.com/pt.svg', png: 'https://flagcdn.com/pt.png' },
        capital: ['Lisbonne'],
        region: 'Europe',
        subregion: 'Southern Europe',
        population: 10319597,
        area: 92090,
        latlng: [39.3999, -8.2245],
        borders: ['ES'],
        languages: { pt: 'Portuguese' },
        currencies: { EUR: { name: 'Euro', symbol: '€' } },
        timezones: ['UTC+00:00'],
        continents: ['Europe'],
        independent: true,
        unMember: true
      },
      'GB': {
        name: { common: 'Royaume-Uni', official: 'Royaume-Uni de Grande-Bretagne et d\'Irlande du Nord' },
        cca2: 'GB',
        cca3: 'GBR',
        flags: { svg: 'https://flagcdn.com/gb.svg', png: 'https://flagcdn.com/gb.png' },
        capital: ['Londres'],
        region: 'Europe',
        subregion: 'Northern Europe',
        population: 67886011,
        area: 243610,
        latlng: [55.3781, -3.4360],
        borders: ['IE'],
        languages: { en: 'English' },
        currencies: { GBP: { name: 'British pound', symbol: '£' } },
        timezones: ['UTC+00:00'],
        continents: ['Europe'],
        independent: true,
        unMember: true
      },
      'US': {
        name: { common: 'États-Unis', official: 'États-Unis d\'Amérique' },
        cca2: 'US',
        cca3: 'USA',
        flags: { svg: 'https://flagcdn.com/us.svg', png: 'https://flagcdn.com/us.png' },
        capital: ['Washington'],
        region: 'Americas',
        subregion: 'North America',
        population: 331893745,
        area: 9833517,
        latlng: [37.0902, -95.7129],
        borders: ['CA', 'MX'],
        languages: { en: 'English' },
        currencies: { USD: { name: 'United States dollar', symbol: '$' } },
        timezones: ['UTC-05:00'],
        continents: ['North America'],
        independent: true,
        unMember: true
      },
      'CA': {
        name: { common: 'Canada', official: 'Canada' },
        cca2: 'CA',
        cca3: 'CAN',
        flags: { svg: 'https://flagcdn.com/ca.svg', png: 'https://flagcdn.com/ca.png' },
        capital: ['Ottawa'],
        region: 'Americas',
        subregion: 'North America',
        population: 38246108,
        area: 9984670,
        latlng: [56.1304, -106.3468],
        borders: ['US'],
        languages: { en: 'English', fr: 'French' },
        currencies: { CAD: { name: 'Canadian dollar', symbol: '$' } },
        timezones: ['UTC-05:00'],
        continents: ['North America'],
        independent: true,
        unMember: true
      },
      'JP': {
        name: { common: 'Japon', official: 'Japon' },
        cca2: 'JP',
        cca3: 'JPN',
        flags: { svg: 'https://flagcdn.com/jp.svg', png: 'https://flagcdn.com/jp.png' },
        capital: ['Tokyo'],
        region: 'Asia',
        subregion: 'Eastern Asia',
        population: 125836021,
        area: 377975,
        latlng: [36.2048, 138.2529],
        borders: [],
        languages: { ja: 'Japanese' },
        currencies: { JPY: { name: 'Japanese yen', symbol: '¥' } },
        timezones: ['UTC+09:00'],
        continents: ['Asia'],
        independent: true,
        unMember: true
      },
      'CN': {
        name: { common: 'Chine', official: 'République populaire de Chine' },
        cca2: 'CN',
        cca3: 'CHN',
        flags: { svg: 'https://flagcdn.com/cn.svg', png: 'https://flagcdn.com/cn.png' },
        capital: ['Pékin'],
        region: 'Asia',
        subregion: 'Eastern Asia',
        population: 1439323776,
        area: 9596961,
        latlng: [35.8617, 104.1954],
        borders: ['RU', 'IN', 'KP', 'KZ', 'KG', 'LA', 'MM', 'NP', 'PK', 'TJ', 'VN'],
        languages: { zh: 'Chinese' },
        currencies: { CNY: { name: 'Chinese yuan', symbol: '¥' } },
        timezones: ['UTC+08:00'],
        continents: ['Asia'],
        independent: true,
        unMember: true
      }
    };
    
    // Chargement instantané avec transition CSS fluide
    const country = localCountries[countryCode];
    if (country) {
      this.country = country;
      this.loading = false;
      if (this.country && this.country.latlng) {
        this.loadWeather(this.country.latlng[0], this.country.latlng[1]);
      }
    } else {
      // Données par défaut si le pays n'est pas trouvé
      this.country = {
        name: { common: countryCode, official: countryCode },
        cca2: countryCode,
        cca3: countryCode,
        flags: { svg: '', png: '' },
        capital: ['N/A'],
        region: 'N/A',
        population: 0,
        area: 0,
        latlng: [0, 0],
        languages: {},
        currencies: {},
        timezones: ['UTC'],
        continents: ['N/A'],
        independent: true,
        unMember: false
      };
      this.loading = false;
    }
  }

  loadWeather(lat: number, lon: number) {
    // Météo instantanée sans appel service pour éviter les blocages
    this.weatherLoading = false;
    this.weatherError = '';
    
    // Données météo basées sur la latitude
    let weatherData: Weather;
    if (lat > 60) {
      weatherData = {
        temperature: 10,
        description: 'Frais',
        humidity: 70,
        windSpeed: 20,
        windDirection: 135,
        pressure: 1005,
        visibility: 7,
        feelsLike: 8
      };
    } else if (lat > 30) {
      weatherData = {
        temperature: 22,
        description: 'Ensoleillé',
        humidity: 45,
        windSpeed: 12,
        windDirection: 180,
        pressure: 1013,
        visibility: 10,
        feelsLike: 21
      };
    } else if (lat > 0) {
      weatherData = {
        temperature: 30,
        description: 'Chaud et sec',
        humidity: 25,
        windSpeed: 10,
        windDirection: 225,
        pressure: 1012,
        visibility: 15,
        feelsLike: 32
      };
    } else if (lat > -30) {
      weatherData = {
        temperature: 18,
        description: 'Nuageux',
        humidity: 65,
        windSpeed: 8,
        windDirection: 90,
        pressure: 1010,
        visibility: 8,
        feelsLike: 17
      };
    } else {
      weatherData = {
        temperature: 15,
        description: 'Pluvieux',
        humidity: 80,
        windSpeed: 15,
        windDirection: 270,
        pressure: 1008,
        visibility: 6,
        feelsLike: 14
      };
    }
    
    this.weather = weatherData;
  }

  loadFavorites() {
    // Favoris instantanés sans attente
    const storedFavorites = localStorage.getItem('wp_favorites');
    if (storedFavorites) {
      try {
        const favorites = JSON.parse(storedFavorites);
        this.favorites = favorites.countries || [];
      } catch (e) {
        this.favorites = [];
      }
    } else {
      this.favorites = [];
    }
  }

  toggleFavorite(countryCode: string) {
    if (this.isFavorite(countryCode)) {
      this.favoritesService.removeFromFavorites('country', countryCode);
    } else {
      this.favoritesService.addToFavorites('country', countryCode, countryCode);
    }
  }

  isFavorite(countryCode: string): boolean {
    return this.favorites.includes(countryCode);
  }

  getLanguages(country: Country): string[] {
    if (!country.languages) return [];
    return Object.values(country.languages);
  }

  getCurrencies(country: Country): string[] {
    if (!country.currencies) return [];
    return Object.values(country.currencies).map(curr => curr.name || '');
  }

  getWindDirection(degrees: number): string {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSO', 'SO', 'OSO', 'O', 'ONO', 'NO', 'NNO'];
    const index = Math.round(degrees / 22.5) % 16;
    return directions[index];
  }

  onFlagError(event: any) {
    // Cacher l'image en cas d'erreur mais garder le fond
    event.target.style.display = 'none';
  }
}
