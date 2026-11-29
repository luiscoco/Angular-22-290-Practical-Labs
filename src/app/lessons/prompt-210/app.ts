import { Component } from '@angular/core';

@Component({
  selector: 'app-prompt-210',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly checks = [
    'XSS event handlers removed',
    'Viewer deletion denied on the server',
    'Unapproved redirect stays local',
    'Public config excludes secrets',
  ];
}
