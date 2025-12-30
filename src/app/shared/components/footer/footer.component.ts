import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="bg-gray-800 text-white py-8 mt-16">
      <div class="container mx-auto px-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- À propos -->
          <div>
            <h3 class="text-lg font-semibold mb-4">WordPokemon</h3>
            <p class="text-gray-300 text-sm">
              Application web combinant la découverte des pays du monde et l'univers des Pokémon. 
              Explorez les données géographiques et les créatures Pokémon dans une interface moderne.
            </p>
          </div>
          
          <!-- Technologies -->
          <div>
            <h3 class="text-lg font-semibold mb-4">Technologies</h3>
            <ul class="text-gray-300 text-sm space-y-2">
              <li>• Angular 17+</li>
              <li>• TypeScript</li>
              <li>• Tailwind CSS</li>
              <li>• REST Countries API</li>
              <li>• PokeAPI</li>
            </ul>
          </div>
          
          <!-- Informations -->
          <div>
            <h3 class="text-lg font-semibold mb-4">Informations</h3>
            <ul class="text-gray-300 text-sm space-y-2">
              <li>• Données pays: REST Countries</li>
              <li>• Données Pokémon: PokeAPI</li>
              <li>• Images: FlagCDN & Pokémon Co.</li>
              <li>• Version: 1.0.0</li>
              <li>• Année: 2025</li>
            </ul>
          </div>
        </div>
        
        <!-- Copyright -->
        <div class="border-t border-gray-700 mt-8 pt-6 text-center">
          <p class="text-gray-400 text-sm">
            © 2025 Fatimatou. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {}
