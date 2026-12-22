import { AfterViewInit, Directive, ElementRef, NgZone, OnDestroy } from '@angular/core';

const EYE_SVG = `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <path d="M2.25 12s3.5-6.25 9.75-6.25S21.75 12 21.75 12s-3.5 6.25-9.75 6.25S2.25 12 2.25 12Z" />
  <circle cx="12" cy="12" r="2.75" />
</svg>`;

const EYE_OFF_SVG = `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <path d="M3 3l18 18" />
  <path d="M10.6 5.85A9.9 9.9 0 0 1 12 5.75c6.25 0 9.75 6.25 9.75 6.25a16.4 16.4 0 0 1-3.15 3.75" />
  <path d="M6.4 7.55A16.2 16.2 0 0 0 2.25 12s3.5 6.25 9.75 6.25c1.2 0 2.33-.2 3.35-.55" />
  <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
</svg>`;

/**
 * Ajoute un bouton œil sur chaque champ password rendu par Form.io
 * pour afficher / masquer le mot de passe, y compris après les redraws.
 */
@Directive({
  selector: '[appPasswordToggle]',
  standalone: true
})
export class PasswordToggleDirective implements AfterViewInit, OnDestroy {
  private observer?: MutationObserver;
  private buttons: HTMLButtonElement[] = [];

  constructor(private readonly host: ElementRef<HTMLElement>, private readonly zone: NgZone) {}

  ngAfterViewInit(): void {
    this.observer = new MutationObserver(() => {
      this.zone.runOutsideAngular(() => this.attach());
    });
    this.observer.observe(this.host.nativeElement, { childList: true, subtree: true });
    this.attach();
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.buttons.forEach(button => button.removeEventListener('click', this.onToggle));
    this.buttons = [];
  }

  private attach(): void {
    this.buttons = this.buttons.filter(button => button.isConnected);
    const inputs = this.host.nativeElement.querySelectorAll<HTMLInputElement>(
      '.formio-component-password input.form-control'
    );
    inputs.forEach(input => {
      const container = input.parentElement;
      if (!container || container.querySelector('.password-toggle')) {
        return;
      }
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'password-toggle';
      button.setAttribute('aria-label', 'Afficher le mot de passe');
      button.setAttribute('aria-pressed', 'false');
      button.innerHTML = EYE_SVG;
      button.addEventListener('click', this.onToggle);
      container.appendChild(button);
      this.buttons.push(button);
    });
  }

  private toggle(input: HTMLInputElement, button: HTMLButtonElement): void {
    const wasVisible = input.type === 'text';
    input.type = wasVisible ? 'password' : 'text';
    button.innerHTML = wasVisible ? EYE_SVG : EYE_OFF_SVG;
    button.setAttribute('aria-label', wasVisible ? 'Afficher le mot de passe' : 'Masquer le mot de passe');
    button.setAttribute('aria-pressed', String(!wasVisible));
  }

  private onToggle = (event: Event): void => {
    const button = event.currentTarget as HTMLButtonElement;
    const input = button.parentElement?.querySelector<HTMLInputElement>('input.form-control');
    if (input) {
      this.toggle(input, button);
    }
  };
}
