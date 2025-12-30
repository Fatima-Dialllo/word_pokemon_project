import { Injectable } from '@angular/core';
import { Translation } from '../../shared/models/translation.model';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  private translations: { [key: string]: Translation } = {
    'en': {
      'app.title': 'World & Pokémons',
      'app.description': 'Explore countries and discover Pokémon',
      'nav.home': 'Home',
      'nav.countries': 'Countries',
      'nav.pokemons': 'Pokémons',
      'nav.favorites': 'Favorites',
      'home.welcome': 'Welcome to World & Pokémons',
      'home.subtitle': 'Discover amazing countries and their Pokémon counterparts',
      'countries.title': 'Countries of the World',
      'countries.search': 'Search countries...',
      'pokemons.title': 'Pokémons',
      'pokemons.search': 'Search pokemons...',
      'favorites.title': 'My Favorites',
      'favorites.empty': 'No favorites yet',
      'button.add': 'Add to Favorites',
      'button.remove': 'Remove from Favorites',
      'loading': 'Loading...',
      'error.generic': 'An error occurred',
      'error.network': 'Network error. Please try again.',
      'error.notFound': 'Not found'
    },
    'fr': {
      'app.title': 'Monde & Pokémons',
      'app.description': 'Explorez les pays et découvrez les Pokémon',
      'nav.home': 'Accueil',
      'nav.countries': 'Pays',
      'nav.pokemons': 'Pokémons',
      'nav.favorites': 'Favoris',
      'home.welcome': 'Bienvenue sur Monde & Pokémons',
      'home.subtitle': 'Découvrez des pays incroyables et leurs homologues Pokémon',
      'countries.title': 'Pays du Monde',
      'countries.search': 'Rechercher des pays...',
      'pokemons.title': 'Pokémons',
      'pokemons.search': 'Rechercher des pokemons...',
      'favorites.title': 'Mes Favoris',
      'favorites.empty': 'Aucun favori pour le moment',
      'button.add': 'Ajouter aux Favoris',
      'button.remove': 'Retirer des Favoris',
      'loading': 'Chargement...',
      'error.generic': 'Une erreur est survenue',
      'error.network': 'Erreur réseau. Veuillez réessayer.',
      'error.notFound': 'Non trouvé'
    }
  };

  private currentLanguage = 'en';

  constructor() {
    // Set default language based on browser locale or saved preference
    const browserLang = navigator.language || (navigator as any).userLanguage;
    if (browserLang.startsWith('fr')) {
      this.currentLanguage = 'fr';
    }
  }

  setLanguage(lang: 'en' | 'fr'): void {
    this.currentLanguage = lang;
  }

  getCurrentLanguage(): string {
    return this.currentLanguage;
  }

  translate(key: string): string {
    const translation = this.translations[this.currentLanguage]?.[key];
    return translation || this.translations['en'][key] || key;
  }
}
