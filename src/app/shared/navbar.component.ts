import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  template: `
    <nav class="navbar">
      <a routerLink="/inscription"
         (click)="scrollToTop()"
         class="navbar-brand"
         aria-label="Novi — Accueil">
        <div class="mark">
          <span class="mark-dot"></span>
        </div>
        <span class="label">Novi</span>
      </a>
      <div class="navbar-actions">
        <a routerLink="/connexion" aria-label="Mon compte" class="navbar-link account-icon">
          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <circle cx="12" cy="8" r="3.75" />
            <path d="M4.5 20c0-3.6 3.35-6.25 7.5-6.25s7.5 2.65 7.5 6.25" />
          </svg>
        </a>
      </div>
    </nav>
  `
})
export class NavbarComponent {
  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
