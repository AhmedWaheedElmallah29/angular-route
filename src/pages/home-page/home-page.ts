import { Component } from '@angular/core';
import { Nav } from '../../components/nav/nav';
import { About } from '../../components/about/about';

@Component({
  selector: 'app-home-page',
  imports: [Nav, About],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {}
