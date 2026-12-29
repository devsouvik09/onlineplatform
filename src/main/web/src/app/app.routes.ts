import { Routes } from '@angular/router';
import { AuthPage } from './auth-page/auth-page';
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', component: Home, title: 'Morrow - Learn something new' },
  { path: 'login', component: AuthPage, data: { mode: 'login' }, title: 'Log in - Morrow' },
  { path: 'signup', component: AuthPage, data: { mode: 'signup' }, title: 'Sign up - Morrow' },
  { path: '**', redirectTo: '' },
];
