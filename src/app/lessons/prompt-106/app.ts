import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'course-internal-106-1',
  template:
    '<section><h3>Auxiliary help panel</h3><p>This view has its own named route outlet.</p></section>',
})
export class HelpPanel {}

@Component({
  selector: 'app-prompt-106',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
