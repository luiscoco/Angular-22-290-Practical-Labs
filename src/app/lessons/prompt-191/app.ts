import { Component } from '@angular/core';

import { DeferredChild as Chart } from './chart';
import { DeferredChild as Details } from './details';
import { DeferredChild as Summary } from './summary';

@Component({
  selector: 'app-prompt-191',
  standalone: true,
  imports: [Summary, Chart, Details],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
