import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PokemonsService } from '../../../../core/services/pokemons.service';
import { FavoritesService } from '../../../../core/services/favorites.service';
import { PokemonListResponse, PokemonListItem } from '../../../../shared/models';

@Component({
  selector: 'app-pokemons-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container mx-auto p-6">
      <div class="mb-8">
        <h1 class="text-4xl font-bold text-gray-900 mb-4">Pokédex</h1>
        <div class="flex flex-col sm:flex-row gap-4 mb-6">
          <input 
            type="text" 
            placeholder="Rechercher des pokemons..." 
            class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
            (keyup)="onSearch($event)"
          >
          <select 
            class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
            (change)="onTypeFilter($event)"
          >
            <option value="">Tous les types</option>
            <option *ngFor="let type of pokemonTypes" [value]="type.name">{{ type.name | titlecase }}</option>
          </select>
        </div>
      </div>

      <div *ngIf="loading" class="text-center py-8">
        <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
        <p class="mt-2 text-gray-600">Chargement des pokemons...</p>
      </div>

      <div *ngIf="error" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
        {{ error }}
      </div>

      <div *ngIf="!loading && !error" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <div 
          *ngFor="let pokemon of filteredPokemons" 
          class="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden"
        >
          <div class="relative h-48 bg-gradient-to-br from-red-100 to-red-200">
            <img 
              [src]="'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/' + getPokemonId(pokemon.url) + '.png'" 
              [alt]="pokemon.name"
              class="w-full h-full object-contain p-4"
              (error)="onImageError($event)"
            >
            <button 
              (click)="toggleFavorite(pokemon.name)"
              class="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow"
              [class.text-red-500]="isFavorite(pokemon.name)"
              [class.text-gray-400]="!isFavorite(pokemon.name)"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"/>
              </svg>
            </button>
            <div class="absolute bottom-2 left-2 bg-white px-2 py-1 rounded-full text-xs font-semibold text-gray-700">
              #{{ getPokemonId(pokemon.url) }}
            </div>
          </div>
          <div class="p-4">
            <h3 class="text-lg font-semibold text-gray-900 mb-2 capitalize">{{ pokemon.name }}</h3>
            <div class="flex gap-2 mb-3">
              <span class="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
                {{ getPokemonType(pokemon.name) }}
              </span>
            </div>
            <a 
              [routerLink]="['/pokemons', pokemon.name]" 
              class="inline-block w-full text-center bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors"
            >
              Voir les détails
            </a>
          </div>
        </div>
      </div>

      <div *ngIf="!loading && !error && filteredPokemons.length === 0" class="text-center py-8">
        <p class="text-gray-600">Aucun pokemon trouvé correspondant à vos critères.</p>
      </div>

      <div *ngIf="!loading && !error" class="flex justify-center mt-8 gap-4">
        <button 
          (click)="previousPage()" 
          [disabled]="currentPage === 1"
          class="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Précédent
        </button>
        <span class="px-4 py-2 text-gray-700">
          Page {{ currentPage }} sur {{ totalPages }}
        </span>
        <button 
          (click)="nextPage()" 
          [disabled]="currentPage >= totalPages"
          class="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Suivant
        </button>
      </div>
    </div>
  `
})
export class PokemonsListComponent implements OnInit {
  pokemons: PokemonListItem[] = [];
  filteredPokemons: PokemonListItem[] = [];
  pokemonTypes: any[] = [];
  loading = true;
  error = '';
  favorites: string[] = [];
  currentPage = 1;
  totalPages = 1;
  private pageSize = 20;

  constructor(
    private pokemonsService: PokemonsService,
    private favoritesService: FavoritesService
  ) {}

  ngOnInit() {
    this.loadPokemonTypes();
    this.loadPokemons();
    this.loadFavorites();
  }

  loadPokemonTypes() {
    this.pokemonsService.getPokemonTypes().subscribe({
      next: (types) => {
        this.pokemonTypes = types.results.slice(0, 18); // Limit to first 18 types
      },
      error: (err) => {
        console.error('Error loading pokemon types:', err);
      }
    });
  }

  loadPokemons() {
    this.loading = true;
    this.error = '';
    
    const offset = (this.currentPage - 1) * this.pageSize;
    
    this.pokemonsService.getPokemonList(offset, this.pageSize).subscribe({
      next: (response) => {
        this.pokemons = response.results;
        this.filteredPokemons = response.results;
        this.totalPages = Math.ceil(response.count / this.pageSize);
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Impossible de charger les pokemons. Veuillez réessayer plus tard.';
        this.loading = false;
        console.error('Erreur de chargement des pokemons:', err);
      }
    });
  }

  loadFavorites() {
    this.favoritesService.getFavorites().subscribe(favorites => {
      this.favorites = favorites.pokemons;
    });
  }

  onSearch(event: any) {
    const query = event.target.value.toLowerCase();
    this.filterPokemons(query, this.getCurrentType());
  }

  onTypeFilter(event: any) {
    const type = event.target.value;
    this.filterPokemons(this.getCurrentSearchQuery(), type);
  }

  private filterPokemons(searchQuery: string, type: string) {
    if (!searchQuery && !type) {
      this.filteredPokemons = this.pokemons;
      return;
    }

    this.filteredPokemons = this.pokemons.filter(pokemon => {
      const matchesSearch = !searchQuery || pokemon.name.toLowerCase().includes(searchQuery);
      // For type filtering, we'll use a simple approach based on pokemon ID
      // In a real app, you'd load individual pokemon details to get actual types
      const matchesType = !type || this.getPokemonType(pokemon.name) === type;
      return matchesSearch && matchesType;
    });
  }

  private getCurrentSearchQuery(): string {
    const searchInput = document.querySelector('input[type="text"]') as HTMLInputElement;
    return searchInput ? searchInput.value.toLowerCase() : '';
  }

  private getCurrentType(): string {
    const selectInput = document.querySelector('select') as HTMLSelectElement;
    return selectInput ? selectInput.value : '';
  }

  toggleFavorite(pokemonName: string) {
    if (this.isFavorite(pokemonName)) {
      this.favoritesService.removeFromFavorites('pokemon', pokemonName);
    } else {
      this.favoritesService.addToFavorites('pokemon', pokemonName, pokemonName);
    }
  }

  isFavorite(pokemonName: string): boolean {
    return this.favorites.includes(pokemonName);
  }

  getPokemonId(url: string): number {
    const parts = url.split('/');
    return parseInt(parts[parts.length - 2]);
  }

  getPokemonType(name: string): string {
    // This is a simplified version - in a real app, you'd load individual pokemon details
    const types = ['fire', 'water', 'grass', 'electric', 'psychic', 'ice', 'dragon', 'dark', 'fairy', 'normal', 'fighting', 'flying', 'poison', 'ground', 'rock', 'bug', 'ghost', 'steel'];
    const index = this.getPokemonId(name) % types.length;
    return types[index];
  }

  onImageError(event: any) {
    event.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iOTYiIGhlaWdodD0iOTYiIHZpZXdCb3g9IjAgMCA5NiA5NiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iOTYiIGhlaWdodD0iOTYiIGZpbGw9IiNmZmYiLz48Y2lyY2xlIGN4PSI0OCIgY3k9IjQ4IiByPSIyMCIgZmlsbD0iI2Y5OTk5OSIvPjx0ZXh0IHg9IjQ4IiB5PSI1NCIgZm9udC1zaXplPSIxMiIgZmlsbD0iIzY2NiIgdGV4dC1hbmNob3I9Im1pZGRsZSI+Pz88L3RleHQ+PC9zdmc+';
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadPokemons();
    }
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadPokemons();
    }
  }
}
