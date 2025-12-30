import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CountriesService } from '../../../../core/services/countries.service';
import { FavoritesService } from '../../../../core/services/favorites.service';
import { CountryListItem } from '../../../../shared/models';

@Component({
  selector: 'app-countries-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container mx-auto p-6">
      <div class="mb-8">
        <h1 class="text-4xl font-bold text-gray-900 mb-4">Pays du Monde</h1>
        <div class="flex flex-col sm:flex-row gap-4 mb-6">
          <input 
            type="text" 
            placeholder="Rechercher des pays..." 
            class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            (keyup)="onSearch($event)"
          >
          <select 
            class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            (change)="onRegionFilter($event)"
          >
            <option value="">Toutes les régions</option>
            <option value="Africa">Afrique</option>
            <option value="Americas">Amériques</option>
            <option value="Asia">Asie</option>
            <option value="Europe">Europe</option>
            <option value="Oceania">Océanie</option>
          </select>
        </div>
      </div>

      <div *ngIf="loading" class="text-center py-8">
        <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <p class="mt-2 text-gray-600">Chargement des pays...</p>
      </div>

      <div *ngIf="error" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
        {{ error }}
      </div>

      <div *ngIf="!loading && !error" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <div 
          *ngFor="let country of filteredCountries" 
          class="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden"
        >
          <div class="relative h-40 bg-gray-100">
            <img 
              [src]="country.flag" 
              [alt]="country.name + ' drapeau'"
              class="w-full h-full object-cover"
              (error)="onImageError($event)"
            >
            <button 
              (click)="toggleFavorite(country.cca2)"
              class="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow"
              [class.text-red-500]="isFavorite(country.cca2)"
              [class.text-gray-400]="!isFavorite(country.cca2)"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"/>
              </svg>
            </button>
          </div>
          <div class="p-4">
            <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ country.name }}</h3>
            <div class="space-y-1 text-sm text-gray-600">
              <p><strong>Région:</strong> {{ country.region }}</p>
              <p><strong>Population:</strong> {{ country.population | number }}</p>
              <p><strong>Superficie:</strong> {{ country.area | number }} km²</p>
            </div>
            <a 
              [routerLink]="['/countries', country.cca2]" 
              class="mt-4 inline-block w-full text-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
            >
              Voir les détails
            </a>
          </div>
        </div>
      </div>

      <div *ngIf="!loading && !error && filteredCountries.length === 0" class="text-center py-8">
        <p class="text-gray-600">Aucun pays trouvé correspondant à vos critères.</p>
      </div>
    </div>
  `
})
export class CountriesListComponent implements OnInit {
  countries: CountryListItem[] = [];
  filteredCountries: CountryListItem[] = [];
  loading = true;
  error = '';
  favorites: string[] = [];

  constructor(
    private countriesService: CountriesService,
    private favoritesService: FavoritesService
  ) {}

  ngOnInit() {
    console.log('🚀 CountriesListComponent initialized!');
    this.loadCountries();
    this.loadFavorites();
  }

  loadCountries() {
    console.log('🚀 Starting to load countries...');
    this.loading = true;
    this.error = '';
    
    this.countriesService.getAllCountries().subscribe({
      next: (countries) => {
        console.log('✅ Countries loaded successfully:', countries);
        this.countries = countries;
        this.filteredCountries = countries;
        this.loading = false;
      },
      error: (err) => {
        console.error('❌ Erreur de chargement des pays:', err);
        this.error = 'Impossible de charger les pays. Veuillez réessayer plus tard.';
        this.loading = false;
      }
    });
  }

  loadFavorites() {
    console.log('🚀 Loading favorites...');
    this.favoritesService.getFavorites().subscribe(favorites => {
      console.log('✅ Favorites loaded:', favorites);
      this.favorites = favorites.countries;
    });
  }

  onSearch(event: any) {
    const query = event.target.value.toLowerCase();
    this.filterCountries(query, this.getCurrentRegion());
  }

  onRegionFilter(event: any) {
    const region = event.target.value;
    this.filterCountries(this.getCurrentSearchQuery(), region);
  }

  private filterCountries(searchQuery: string, region: string) {
    this.filteredCountries = this.countries.filter(country => {
      const matchesSearch = country.name.toLowerCase().includes(searchQuery);
      const matchesRegion = !region || country.region === region;
      return matchesSearch && matchesRegion;
    });
  }

  private getCurrentSearchQuery(): string {
    const searchInput = document.querySelector('input[type="text"]') as HTMLInputElement;
    return searchInput ? searchInput.value.toLowerCase() : '';
  }

  private getCurrentRegion(): string {
    const selectInput = document.querySelector('select') as HTMLSelectElement;
    return selectInput ? selectInput.value : '';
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

  onImageError(event: any) {
    event.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjIxMyIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzIwIiBoZWlnaHQ9IjIxMyIgZmlsbD0iI2Y3ZjdmNyIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjE2IiBmaWxsPSIjOTk5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+RmxhZyBub3QgYXZhaWxhYmxlPC90ZXh0Pjwvc3ZnPg==';
  }
}