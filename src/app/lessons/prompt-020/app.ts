import { JsonPipe } from '@angular/common';
import { Component, InjectionToken, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Observable, of } from 'rxjs';

interface Reader {
  list(): Observable<string[]>;
}
const READER = new InjectionToken<Reader>('READER');
const memoryReader: Reader = { list: () => of(['Book', 'Pen']) };

@Component({
  selector: 'app-prompt-020',
  standalone: true,
  imports: [JsonPipe],
  providers: [{ provide: READER, useValue: memoryReader }],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly reader = inject(READER);
  readonly items = toSignal(this.reader.list(), { initialValue: [] as string[] });
}
