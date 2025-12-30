import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { CountriesListComponent } from './features/countries/pages/countries-list/countries-list.component';
import { CountryDetailComponent } from './features/countries/pages/country-detail/country-detail.component';
import { PokemonsListComponent } from './features/pokemons/pages/pokemons-list/pokemons-list.component';
import { PokemonDetailComponent } from './features/pokemons/pages/pokemon-detail/pokemon-detail.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'countries', component: CountriesListComponent },
  { path: 'countries/:id', component: CountryDetailComponent },
  { path: 'pokemons', component: PokemonsListComponent },
  { path: 'pokemons/:name', component: PokemonDetailComponent },
  { path: '**', redirectTo: '' }
];