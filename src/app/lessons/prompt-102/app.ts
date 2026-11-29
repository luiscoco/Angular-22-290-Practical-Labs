import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

import { SelectivePreloading } from '../../routing-support';

@Component({
  selector: 'app-prompt-102',
  standalone: true,
  imports: [RouterLink, RouterOutlet, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly preload = inject(SelectivePreloading);
}
