import { JsonPipe } from '@angular/common';
import { Component, Injectable, InjectionToken, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Observable, of } from 'rxjs';

interface DataSource {
  list(): Observable<string[]>;
}
const DATA_SOURCE = new InjectionToken<DataSource>('DATA_SOURCE');
@Injectable()
class FeatureService {
  readonly source = inject(DATA_SOURCE);
  load() {
    return this.source.list();
  }
}

@Component({
  selector: 'app-prompt-080',
  standalone: true,
  imports: [JsonPipe],
  providers: [
    FeatureService,
    { provide: DATA_SOURCE, useValue: { list: () => of(['Feature-owned', 'Contract-driven']) } },
  ],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly feature = inject(FeatureService);
  readonly items = toSignal(this.feature.load(), { initialValue: [] as string[] });
}
