import { Component, inject, signal } from '@angular/core';

import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-prompt-223',
  standalone: true,
  imports: [TranslatePipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly translations = inject(TranslateService);
  readonly language = signal('en');
  constructor() {
    this.translations.setTranslation('en', {
      course: { title: 'Reactive Angular', start: 'Start lesson' },
    });
    this.translations.setTranslation('es', {
      course: { title: 'Angular reactivo', start: 'Comenzar lección' },
    });
    this.translations.use('en');
  }
  change(language: string) {
    this.language.set(language);
    this.translations.use(language);
  }
}
