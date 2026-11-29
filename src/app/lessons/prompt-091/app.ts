import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'course-internal-91-1',
  template: '<section><h3>Course home</h3></section>',
})
export class HomePage {}
@Component({
  selector: 'course-internal-91-2',
  template: '<section><h3>About this course</h3></section>',
})
export class AboutPage {}

@Component({
  selector: 'app-prompt-091',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
