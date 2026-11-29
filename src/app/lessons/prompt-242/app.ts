import { JsonPipe } from '@angular/common';
import {
  Component,
  ViewContainerRef,
  output,
  outputBinding,
  signal,
  viewChild,
} from '@angular/core';

@Component({
  selector: 'dynamic-save-card',
  template: '<button (click)="save()">Save dynamic course</button>',
})
class SaveCard {
  readonly saved = output<string>();
  save() {
    this.saved.emit('Saved course');
  }
}

@Component({
  selector: 'app-prompt-242',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly events = signal<string[]>([]);
  readonly slot = viewChild.required('slot', { read: ViewContainerRef });
  create() {
    this.slot().clear();
    this.slot().createComponent(SaveCard, {
      bindings: [
        outputBinding<string>('saved', (value) =>
          this.events.update((events) => [...events, value]),
        ),
      ],
    });
  }
  clear() {
    this.slot().clear();
  }
}
