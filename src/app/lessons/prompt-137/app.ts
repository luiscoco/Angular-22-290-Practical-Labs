import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { map, scan } from 'rxjs';

import {
  PristineChangeEvent,
  StatusChangeEvent,
  TouchedChangeEvent,
  ValueChangeEvent,
} from '@angular/forms';

@Component({
  selector: 'app-prompt-137',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly profile = new FormGroup({ name: new FormControl('', { nonNullable: true }) });
  readonly events = toSignal(
    this.profile.events.pipe(
      map((event) =>
        event instanceof ValueChangeEvent
          ? 'value'
          : event instanceof StatusChangeEvent
            ? 'status'
            : event instanceof TouchedChangeEvent
              ? 'touched'
              : event instanceof PristineChangeEvent
                ? 'pristine'
                : 'other',
      ),
      scan((events: string[], event) => [...events.slice(-9), event], [] as string[]),
    ),
    { initialValue: [] },
  );
}
