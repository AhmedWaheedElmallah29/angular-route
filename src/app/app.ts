import { Component, signal } from '@angular/core';
import { Nav } from '../components/nav/nav';
import { About } from '../components/about/about';
import { HomePage } from '../pages/home-page/home-page';
import { AboutPage } from '../pages/about-page/about-page';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [HomePage, AboutPage, RouterOutlet, Nav],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
