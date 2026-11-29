import { Component, input } from '@angular/core';

@Component({
  selector: 'app-prompt-184',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly strategy = input('server');
  readonly id = input('known');
}
