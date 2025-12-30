import { Component, OnInit } from "@angular/core";
import { RouterLink } from "@angular/router";
import { CommonModule } from "@angular/common";
import { Observable } from "rxjs";
import { FavoritesService } from "../../core/services/favorites.service";
import { FavoritesState } from "../../shared/models";
import { TranslatePipe } from "../../shared/pipes/translate.pipe";

@Component({
  selector: "app-home",
  standalone: true,
  imports: [RouterLink, CommonModule, TranslatePipe],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <!-- Hero Section -->
      <section class="relative overflow-hidden bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div class="text-center">
            <h1 class="text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl">
              {{ 'home.welcome' | translate }}
            </h1>
            <p class="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
              {{ 'home.subtitle' | translate }}
            </p>
            <div class="mt-5 max-w-md mx-auto sm:flex sm:justify-center md:mt-8">
              <div class="rounded-md shadow">
                <a routerLink="/countries" class="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 md:py-4 md:text-lg md:px-10">
                  {{ 'nav.countries' | translate }}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Navigation Cards -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 21l18-18M8.5 8.5l7 7M8.5 15.5l7-7"></path>
                </svg>
              </div>
              <h2 class="ml-3 text-2xl font-bold text-gray-900">{{ 'nav.countries' | translate }}</h2>
            </div>
            <p class="text-gray-600 mb-6">Explorez les pays du monde entier avec des informations détaillées, des drapeaux, des capitales et des données géographiques.</p>
            <a routerLink="/countries" class="inline-flex items-center text-blue-600 hover:text-blue-700">
              {{ 'nav.countries' | translate }}
              <svg class="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </a>
          </div>

          <div class="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <svg class="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
                </svg>
              </div>
              <h2 class="ml-3 text-2xl font-bold text-gray-900">{{ 'nav.pokemons' | translate }}</h2>
            </div>
            <p class="text-gray-600 mb-6">Découvrez des créatures Pokémon étonnantes avec des statistiques détaillées, des capacités, des types et des informations d'évolution.</p>
            <a routerLink="/pokemons" class="inline-flex items-center text-red-600 hover:text-red-700">
              {{ 'nav.pokemons' | translate }}
              <svg class="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </a>
          </div>
        </div>
      </section>

      <!-- Favorites Section -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div *ngIf="favorites$ | async as favorites; else loading">
          <div *ngIf="favorites.countries.length > 0 || favorites.pokemons.length > 0; else noFavorites">
            <h2 class="text-3xl font-bold text-gray-900 mb-8">{{ 'favorites.title' | translate }}</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div class="bg-white rounded-xl shadow-lg p-6">
                <h3 class="text-xl font-semibold text-gray-900 mb-4">{{ 'nav.countries' | translate }} {{ 'favorites.title' | translate }}</h3>
                <div *ngIf="favorites.countries.length > 0; else noCountryFavorites">
                  <div class="space-y-2">
                    <a *ngFor="let countryId of favorites.countries" 
                       [routerLink]="['/countries', countryId]" 
                       class="block p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      {{ countryId }}
                    </a>
                  </div>
                </div>
                <ng-template #noCountryFavorites>
                  <p class="text-gray-500">{{ 'favorites.empty' | translate }}</p>
                </ng-template>
              </div>

              <div class="bg-white rounded-xl shadow-lg p-6">
                <h3 class="text-xl font-semibold text-gray-900 mb-4">{{ 'nav.pokemons' | translate }} {{ 'favorites.title' | translate }}</h3>
                <div *ngIf="favorites.pokemons.length > 0; else noPokemonFavorites">
                  <div class="space-y-2">
                    <a *ngFor="let pokemonId of favorites.pokemons" 
                       [routerLink]="['/pokemons', pokemonId]" 
                       class="block p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors capitalize">
                      {{ pokemonId }}
                    </a>
                  </div>
                </div>
                <ng-template #noPokemonFavorites>
                  <p class="text-gray-500">{{ 'favorites.empty' | translate }}</p>
                </ng-template>
              </div>
            </div>
          </div>
        </div>

        <ng-template #loading>
          <div class="text-center py-12">
            <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <p class="mt-2 text-gray-600">{{ 'loading' | translate }}...</p>
          </div>
        </ng-template>

        <ng-template #noFavorites>
          <div class="text-center py-12">
            <h2 class="text-3xl font-bold text-gray-900 mb-4">{{ 'favorites.empty' | translate }}</h2>
            <p class="text-gray-600 mb-8">Commencez à explorer et ajoutez vos pays et pokémons favoris !</p>
            <div class="flex justify-center gap-4">
              <a routerLink="/countries" class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                {{ 'nav.countries' | translate }}
              </a>
              <a routerLink="/pokemons" class="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                {{ 'nav.pokemons' | translate }}
              </a>
            </div>
          </div>
        </ng-template>
      </section>
    </div>
  `
})
export class HomeComponent implements OnInit {
  favorites$!: Observable<FavoritesState>;

  constructor(private favoritesService: FavoritesService) {}

  ngOnInit() {
    this.favorites$ = this.favoritesService.getFavorites();
  }
}
