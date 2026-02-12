import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes } from '@angular/router';
import { App } from './app/app';
import { Login } from './app/login/login';
import { Register } from './app/register/register';
import { Dashboard } from './app/dashboard/dashboard';
import { Terms } from './app/terms/terms';

const routes: Routes = [
  { path: '', component: Login },
  { path: 'register', component: Register },
  { path: 'dashboard', component: Dashboard },
  { path: 'terms', component: Terms }
];

bootstrapApplication(App, {
  providers: [provideRouter(routes)]
}).catch(err => console.error(err));
