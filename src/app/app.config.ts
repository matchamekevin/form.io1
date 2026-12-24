import { ApplicationConfig, importProvidersFrom, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { FormioAppConfig, FormioModule } from '@formio/angular';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    importProvidersFrom(FormioModule),
    // Config locale (pas de backend Form.io) : évite l'avertissement "You must provide an AppConfig"
    { provide: FormioAppConfig, useValue: { apiUrl: '', appUrl: '' } }
  ]
};
