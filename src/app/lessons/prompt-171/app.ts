import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';

import { Listbox, Option } from '@angular/aria/listbox';

@Component({
  selector: 'app-prompt-171',
  standalone: true,
  imports: [Listbox, Option, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly selected = signal<string[]>(['Beginner']);
}
