import { Component, inject, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-prompt-270',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  private readonly sanitizer = inject(DomSanitizer);
  readonly safe = this.sanitizer.bypassSecurityTrustResourceUrl('http://localhost:4202/prompt-270');
  readonly broken = this.sanitizer.bypassSecurityTrustResourceUrl(
    'http://localhost:4202/prompt-270?breakHydration=1',
  );
  readonly reproduce = signal(false);
}
