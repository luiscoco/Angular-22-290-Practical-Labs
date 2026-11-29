import { Component, computed, signal } from '@angular/core';
import { FormField, createMetadataKey, form, metadata, required } from '@angular/forms/signals';
const HELP = createMetadataKey<string>();
@Component({
  selector: 'app-prompt-280',
  imports: [FormField],
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly detailed = signal(false);
  readonly data = signal({ name: '' });
  readonly fields = form(this.data, (p) => {
    required(p.name);
    metadata(p.name, HELP, () =>
      this.detailed()
        ? 'Use the name that appears on your course certificate.'
        : 'Enter your name.',
    );
  });
  readonly help = computed(() => this.fields.name().metadata(HELP)?.() ?? '');
}
