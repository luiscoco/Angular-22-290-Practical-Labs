import { Component, input } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

interface Course {
  id: string;
  name: string;
  role: string;
}

@Component({
  selector: 'app-prompt-249',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly course = input.required<Course>();
}
