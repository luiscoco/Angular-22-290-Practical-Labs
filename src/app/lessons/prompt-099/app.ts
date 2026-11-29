import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'course-internal-99-1',
  template: '<section><h3>Resolved before activation</h3><pre>{{course | json}}</pre></section>',
  imports: [JsonPipe],
})
export class ResolvedCourse {
  readonly course = inject(ActivatedRoute).snapshot.data['course'];
}

@Component({
  selector: 'app-prompt-099',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
