import { Component, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-prompt-184',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly preview = inject(DomSanitizer).bypassSecurityTrustResourceUrl(
    'http://localhost:4202/prompt-184/server/known',
  );
}
