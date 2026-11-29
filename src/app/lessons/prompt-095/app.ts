import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({ selector: 'course-internal-95-1', template: '<h3>Feature course list</h3>' })
export class CourseList {}
@Component({ selector: 'course-internal-95-2', template: '<h3>Feature settings</h3>' })
export class FeatureSettings {}

@Component({
  selector: 'app-prompt-095',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
