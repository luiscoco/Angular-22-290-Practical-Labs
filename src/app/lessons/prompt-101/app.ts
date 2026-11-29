import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-prompt-101',
  standalone: true,
  imports: [RouterLink],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly id = input.required<string>();
  readonly lessonTitle = input('');
}
