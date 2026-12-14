
import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Login } from './pages/login/login';
import { Breeds } from './pages/breeds/breeds';

export const routes: Routes = [

  { path: 'home', component: Home},

  { path: 'about', component: About},

  { path: 'login', component: Login},

  { path: 'breeds', component: Breeds },

  { path: '', redirectTo: 'home', pathMatch: 'full'},

  { path: '**', redirectTo: 'home'}
];
