import { Component, Directive, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Directive({
  selector: '[courseHighlight]',
  host: { '[style.backgroundColor]': 'courseHighlight()' },
})
class Highlight {
  readonly courseHighlight = input('#fef3c7');
}

@Component({
  selector: 'app-prompt-081',
  standalone: true,
  imports: [Highlight, FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly color = signal('#fef3c7');
}
