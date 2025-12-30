import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";
import { map } from "rxjs/operators";
import { FavoritesState } from "../../shared/models";

@Injectable({
  providedIn: "root"
})
export class FavoritesService {
  private favoritesKey = "wp_favorites";
  private favorites$ = new BehaviorSubject<FavoritesState>({
    countries: [],
    pokemons: []
  });

  constructor() {
    this.loadFavorites();
  }

  getFavorites(): Observable<FavoritesState> {
    return this.favorites$.asObservable();
  }

  addToFavorites(type: "country" | "pokemon", id: string, name: string): void {
    const current = this.favorites$.value;
    const updated = { ...current };
    
    if (type === "country") {
      if (!updated.countries.includes(id)) {
        updated.countries.push(id);
      }
    } else if (type === "pokemon") {
      if (!updated.pokemons.includes(id)) {
        updated.pokemons.push(id);
      }
    }
    
    this.favorites$.next(updated);
    this.saveFavorites();
  }

  removeFromFavorites(type: "country" | "pokemon", id: string): void {
    const current = this.favorites$.value;
    const updated = { ...current };
    
    if (type === "country") {
      updated.countries = updated.countries.filter(countryId => countryId !== id);
    } else if (type === "pokemon") {
      updated.pokemons = updated.pokemons.filter(pokemonId => pokemonId !== id);
    }
    
    this.favorites$.next(updated);
    this.saveFavorites();
  }

  isFavorite(type: "country" | "pokemon", id: string): Observable<boolean> {
    return this.favorites$.asObservable().pipe(
      map(favorites => {
        if (type === "country") {
          return favorites.countries.includes(id);
        } else if (type === "pokemon") {
          return favorites.pokemons.includes(id);
        }
        return false;
      })
    );
  }

  private loadFavorites(): void {
    const stored = localStorage.getItem(this.favoritesKey);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        this.favorites$.next(parsed);
      } catch (error) {
        console.error("Error loading favorites:", error);
      }
    }
  }

  private saveFavorites(): void {
    const current = this.favorites$.value;
    localStorage.setItem(this.favoritesKey, JSON.stringify(current));
  }
}
