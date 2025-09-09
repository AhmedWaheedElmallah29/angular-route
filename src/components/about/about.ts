import { Component } from '@angular/core';
import { Social } from '../social/social';
import { Btn } from '../btn/btn';

@Component({
  selector: 'app-about',
  imports: [Social, Btn],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {}
