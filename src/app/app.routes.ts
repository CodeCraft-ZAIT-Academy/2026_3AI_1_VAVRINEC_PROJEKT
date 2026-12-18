import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { AnimeList } from './anime-list/anime-list';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  { path: 'anime', component: AnimeList },
  { path: '**', redirectTo: 'dashboard' }
];