import { ChangeDetectorRef, Component, NgZone, OnInit } from '@angular/core';
import { FormioModule } from '@formio/angular';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { FORMIO_OPTIONS, FORMIO_RENDER_OPTIONS } from '../shared/formio.config';
import { NavbarComponent } from '../shared/navbar.component';
import { PasswordToggleDirective } from '../shared/password-toggle.directive';
import { SoftBackgroundComponent } from '../shared/soft-background.component';
import { LOGIN_FORM } from './login.form';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormioModule, RouterLink, NavbarComponent, PasswordToggleDirective, SoftBackgroundComponent],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  form = LOGIN_FORM;
  submission: any = { data: {} };
  options = FORMIO_OPTIONS;
  renderOptions = FORMIO_RENDER_OPTIONS;

  showSuccess = false;
  showError = false;
  errorMessage = '';
  errorMessages: string[] = [];
  loading = true;
  private lastResultAt = 0;

  constructor(
    private readonly cdr: ChangeDetectorRef,
    private readonly zone: NgZone,
    private readonly auth: AuthService
  ) {}

  ngOnInit(): void {
    setTimeout(() => {
      this.zone.run(() => {
        this.loading = false;
        this.cdr.detectChanges();
      });
    }, 700);
  }

  onSubmit(event: any): void {
    this.showSuccess = false;
    this.showError = false;
    this.errorMessage = '';
    this.errorMessages = [];
    this.loading = true;

    // Simulation d'appel API avec vérification des identifiants
    setTimeout(() => {
      this.auth.login(event.data).then(
        (account) => {
          this.zone.run(() => {
            this.loading = false;
            this.showSuccess = true;
            this.lastResultAt = Date.now();
            this.firstName = account.firstName;
            this.cdr.detectChanges();
          });
        },
        (err: Error) => {
          this.zone.run(() => {
            this.loading = false;
            this.showError = true;
            this.errorMessage = err.message;
            this.lastResultAt = Date.now();
            this.cdr.detectChanges();
          });
        }
      );
    }, 700);
  }

  firstName = '';

  onChange(_event: any): void {
    if (Date.now() - this.lastResultAt < 500) {
      return;
    }
    this.showSuccess = false;
    this.showError = false;
    this.errorMessage = '';
    this.errorMessages = [];
  }

  onErrorChange(errors: any): void {
    if (Date.now() - this.lastResultAt < 500) {
      return;
    }
    const list = Array.isArray(errors) ? errors : [];
    this.errorMessages = [...new Set(list.map((e: any) => e?.message).filter(Boolean))];
    this.showError = list.length > 0;
    if (list.length > 0) {
      this.errorMessage = '';
    }
  }
}
