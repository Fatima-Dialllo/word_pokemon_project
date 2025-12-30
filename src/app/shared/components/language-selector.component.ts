import { Component, inject } from '@angular/core';
import { TranslationService } from '../../core/services/translation.service';

@Component({
  selector: 'app-language-selector',
  standalone: true,
  template: `
    <div class="language-selector">
      <button 
        [class]="currentLanguage === 'en' ? 'active' : ''"
        (click)="switchLanguage('en')"
        class="lang-btn">
        EN
      </button>
      <button 
        [class]="currentLanguage === 'fr' ? 'active' : ''"
        (click)="switchLanguage('fr')"
        class="lang-btn">
        FR
      </button>
    </div>
  `,
  styles: [`
    .language-selector {
      display: flex;
      gap: 8px;
      align-items: center;
    }
    
    .lang-btn {
      padding: 4px 8px;
      border: 1px solid #ccc;
      background: white;
      cursor: pointer;
      border-radius: 4px;
      transition: all 0.2s;
    }
    
    .lang-btn:hover {
      background: #f0f0f0;
    }
    
    .lang-btn.active {
      background: #007bff;
      color: white;
      border-color: #007bff;
    }
  `]
})
export class LanguageSelectorComponent {
  private translationService = inject(TranslationService);
  
  get currentLanguage(): string {
    return this.translationService.getCurrentLanguage();
  }
  
  switchLanguage(lang: 'en' | 'fr'): void {
    this.translationService.setLanguage(lang);
  }
}
