import { Component, Resource, input } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Course {
  id: string;
  name: string;
  role: string;
}

@Component({
  selector: 'app-prompt-247',
  standalone: true,
  imports: [RouterLink],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly course = input.required<Resource<Course | undefined>>();
}
