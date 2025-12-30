import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HomeComponent } from './features/home/home.component';
import { CountriesListComponent } from './features/countries/pages/countries-list/countries-list.component';
import { CountryDetailComponent } from './features/countries/pages/country-detail/country-detail.component';
import { PokemonsListComponent } from './features/pokemons/pages/pokemons-list/pokemons-list.component';
import { PokemonDetailComponent } from './features/pokemons/pages/pokemon-detail/pokemon-detail.component';

const routes = [
  { path: '', component: HomeComponent },
  { path: 'countries', component: CountriesListComponent },
  { path: 'countries/:id', component: CountryDetailComponent },
  { path: 'pokemons', component: PokemonsListComponent },
  { path: 'pokemons/:id', component: PokemonDetailComponent },
  { path: '**', redirectTo: '' }
];

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient()
  ]
};
