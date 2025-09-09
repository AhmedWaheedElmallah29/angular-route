import { Routes } from '@angular/router';
import { AboutPage } from '../pages/about-page/about-page';
import { HomePage } from '../pages/home-page/home-page';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'about', component: AboutPage },
];
