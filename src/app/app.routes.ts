import { Routes } from '@angular/router';
import { HomePage } from './pages/home/home.page';
import { CreatePage } from './pages/create/create.page';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'crear', component: CreatePage },
  { path: '**', redirectTo: '' }
];
