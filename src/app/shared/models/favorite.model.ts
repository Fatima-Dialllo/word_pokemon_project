export interface Favorite {
  id: string;
  name: string;
  type: 'country' | 'pokemon';
  addedAt: Date;
}

export interface FavoritesState {
  countries: string[];
  pokemons: string[];
}
