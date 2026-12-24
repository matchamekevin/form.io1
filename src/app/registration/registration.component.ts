import { ChangeDetectorRef, Component, NgZone, OnInit, ViewChild } from '@angular/core';
import { FormioComponent, FormioModule } from '@formio/angular';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { FORMIO_OPTIONS, FORMIO_RENDER_OPTIONS } from '../shared/formio.config';
import { NavbarComponent } from '../shared/navbar.component';
import { PasswordToggleDirective } from '../shared/password-toggle.directive';
import { SoftBackgroundComponent } from '../shared/soft-background.component';
import { REGISTRATION_FORM } from './registration.form';

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [CommonModule, FormioModule, RouterLink, NavbarComponent, PasswordToggleDirective, SoftBackgroundComponent],
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.scss']
})
export class RegistrationComponent implements OnInit {
  @ViewChild(FormioComponent) formioComponent?: FormioComponent;

  form = REGISTRATION_FORM;
  submission: any = { data: {} };
  options = FORMIO_OPTIONS;
  renderOptions = FORMIO_RENDER_OPTIONS;

  showSuccess = false;
  showError = false;
  errorMessages: string[] = [];
  errorTitle = 'Vérifiez les champs du formulaire';
  errorSubtitle = 'Certaines informations requises sont manquantes ou invalides.';
  loading = true;
  private lastResultAt = 0;

  constructor(
    private readonly cdr: ChangeDetectorRef,
    private readonly zone: NgZone,
    private readonly auth: AuthService
  ) {}

  ngOnInit(): void {
    // Simule le chargement initial du formulaire pour afficher le skeleton
    setTimeout(() => {
      this.zone.run(() => {
        this.loading = false;
        this.cdr.detectChanges();
      });
    }, 700);
  }

  onSubmit(event: any): void {
    // Double sécurité : vérifier la validité du formulaire avant tout envoi
    const formio = this.formioComponent?.formio;
    if (formio && formio.errors?.length) {
      this.showSuccess = false;
      this.showError = true;
      this.cdr.detectChanges();
      return;
    }

    this.showSuccess = false;
    this.showError = false;
    this.errorMessages = [];
    this.errorTitle = 'Vérifiez les champs du formulaire';
    this.errorSubtitle = 'Certaines informations requises sont manquantes ou invalides.';
    this.loading = true;

    // Simulation d'envoi API avec vérification des données (à remplacer par HttpClient)
    setTimeout(() => {
      this.auth.register(event.data).then(
        () => {
          this.zone.run(() => {
            this.loading = false;
            this.showSuccess = true;
            this.lastResultAt = Date.now();
            this.cdr.detectChanges();
          });
        },
        (err: Error) => {
          this.zone.run(() => {
            this.loading = false;
            this.showError = true;
            this.errorTitle = 'Inscription impossible';
            this.errorSubtitle = '';
            this.errorMessages = [err.message];
            this.lastResultAt = Date.now();
            this.cdr.detectChanges();
          });
        }
      );
    }, 900);
  }

  onChange(_event: any): void {
    // Form.io émet un « change » juste après la soumission : on ne masque pas le bandeau succès.
    if (Date.now() - this.lastResultAt < 500) {
      return;
    }
    this.showSuccess = false;
    this.showError = false;
    this.errorMessages = [];
    this.errorTitle = 'Vérifiez les champs du formulaire';
    this.errorSubtitle = 'Certaines informations requises sont manquantes ou invalides.';
  }

  onErrorChange(errors: any): void {
    if (Date.now() - this.lastResultAt < 500) {
      return;
    }
    const list = Array.isArray(errors) ? errors : [];
    this.errorMessages = [...new Set(list.map((e: any) => e?.message).filter(Boolean))];
    this.errorTitle = 'Vérifiez les champs du formulaire';
    this.errorSubtitle = 'Certaines informations requises sont manquantes ou invalides.';
    this.showError = list.length > 0;
  }
}
