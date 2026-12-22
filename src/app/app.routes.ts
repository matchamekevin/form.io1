import { Routes } from '@angular/router';
import { RegistrationComponent } from './registration/registration.component';
import { LoginComponent } from './login/login.component';

export const routes: Routes = [
  { path: '', redirectTo: '/inscription', pathMatch: 'full' },
  { path: 'inscription', component: RegistrationComponent },
  { path: 'connexion', component: LoginComponent },
  { path: '**', redirectTo: '/inscription' }
];
