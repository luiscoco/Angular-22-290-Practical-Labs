import { Component } from '@angular/core';

import { DeferredChild as Report } from './report';

@Component({
  selector: 'app-prompt-192',
  standalone: true,
  imports: [Report],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
