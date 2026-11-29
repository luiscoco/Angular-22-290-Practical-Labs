import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FormField, applyEach, form, required } from '@angular/forms/signals';
interface FieldConfig {
  name: string;
  label: string;
  required: boolean;
}
function validConfig(value: unknown): value is FieldConfig {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v['name'] === 'string' &&
    /^[a-z][a-z0-9_]{0,24}$/.test(v['name']) &&
    typeof v['label'] === 'string' &&
    v['label'].length > 0 &&
    typeof v['required'] === 'boolean'
  );
}
@Component({
  selector: 'app-prompt-282',
  imports: [FormField, FormsModule, JsonPipe],
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly config = signal<FieldConfig[]>([
    { name: 'student', label: 'Student name', required: true },
    { name: 'city', label: 'City', required: false },
  ]);
  readonly json = signal(JSON.stringify(this.config(), null, 2));
  readonly status = signal('Ready');
  readonly data = signal<Record<string, string>>({ student: '', city: '' });
  readonly fields = form(this.data, (p) => {
    applyEach(p, (field) =>
      required(field, {
        when: ({ key }) => this.config().find((c) => c.name === key())?.required ?? false,
      }),
    );
  });
  apply() {
    try {
      const raw: unknown = JSON.parse(this.json());
      if (
        !Array.isArray(raw) ||
        raw.length < 1 ||
        raw.length > 8 ||
        !raw.every(validConfig) ||
        new Set(raw.map((v) => v.name)).size !== raw.length
      )
        throw new Error('Invalid field configuration');
      this.config.set(raw);
      this.data.set(Object.fromEntries(raw.map((v) => [v.name, ''])));
      this.status.set('Configuration applied');
    } catch {
      this.status.set('Invalid field configuration');
    }
  }
}
