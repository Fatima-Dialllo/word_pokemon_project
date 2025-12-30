import { Component } from "@angular/core";
import { RouterLink, RouterLinkActive } from "@angular/router";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-navigation",
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  template: `
    <nav class="bg-white shadow-sm border-b sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <div class="flex items-center">
            <a routerLink="/" class="flex items-center space-x-2">
              <div class="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <span class="text-white font-bold text-sm">WP</span>
              </div>
              <span class="text-xl font-bold text-gray-900">World & Pokémons</span>
            </a>
          </div>
          
          <div class="hidden md:flex items-center space-x-8">
            <a routerLink="/" 
               routerLinkActive="text-indigo-600 border-b-2 border-indigo-600"
               [routerLinkActiveOptions]="{ exact: true }"
               class="px-3 py-2 text-gray-700 hover:text-indigo-600 transition-colors">
              Home
            </a>
            <a routerLink="/countries" 
               routerLinkActive="text-indigo-600 border-b-2 border-indigo-600"
               class="px-3 py-2 text-gray-700 hover:text-indigo-600 transition-colors">
              Countries
            </a>
            <a routerLink="/pokemons" 
               routerLinkActive="text-indigo-600 border-b-2 border-indigo-600"
               class="px-3 py-2 text-gray-700 hover:text-indigo-600 transition-colors">
              Pokémons
            </a>
          </div>
          
          <!-- Mobile menu button -->
          <div class="md:hidden flex items-center">
            <button (click)="toggleMobileMenu()" class="p-2 rounded-md text-gray-700 hover:text-indigo-600">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>
          </div>
        </div>
        
        <!-- Mobile menu -->
        <div *ngIf="mobileMenuOpen" class="md:hidden border-t border-gray-200 py-2">
          <a routerLink="/" 
             (click)="closeMobileMenu()"
             class="block px-3 py-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-50">
            Home
          </a>
          <a routerLink="/countries" 
             (click)="closeMobileMenu()"
             class="block px-3 py-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-50">
            Countries
          </a>
          <a routerLink="/pokemons" 
             (click)="closeMobileMenu()"
             class="block px-3 py-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-50">
            Pokémons
          </a>
        </div>
      </div>
    </nav>
  `
})
export class NavigationComponent {
  mobileMenuOpen = false;

  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMobileMenu() {
    this.mobileMenuOpen = false;
  }
}
