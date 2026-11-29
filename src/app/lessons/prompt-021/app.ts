import { Component } from '@angular/core';

@Component({
  selector: 'course-welcome',
  template: '<p>A standalone child renders through an explicit import.</p>',
})
class Welcome {}

@Component({
  selector: 'app-prompt-021',
  standalone: true,
  imports: [Welcome],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
