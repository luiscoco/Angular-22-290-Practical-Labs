import { Component, signal } from '@angular/core';
import {
  FormField,
  applyEach,
  applyWhen,
  email,
  form,
  required,
  schema,
} from '@angular/forms/signals';
const CONTACT = schema<{ email: string }>((p) => {
  required(p.email);
  email(p.email);
});
@Component({
  selector: 'app-prompt-281',
  imports: [FormField],
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly data = signal({ business: false, taxId: '', contacts: [{ email: '' }] });
  readonly fields = form(this.data, (p) => {
    applyEach(p.contacts, CONTACT);
    applyWhen(
      p.taxId,
      () => this.data().business,
      (path) => required(path),
    );
  });
  toggle() {
    this.data.update((v) => ({ ...v, business: !v.business }));
  }
  add() {
    this.data.update((v) => ({ ...v, contacts: [...v.contacts, { email: '' }] }));
  }
}
