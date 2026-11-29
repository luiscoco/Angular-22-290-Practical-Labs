import { Component, Injectable, inject, signal } from '@angular/core';

import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { Store } from '@ngrx/store';
import { incrementArchitecture } from '../../classic-state';
@Injectable()
class FeatureCounter {
  readonly count = signal(0);
  increment() {
    this.count.update((n) => n + 1);
  }
}
const ArchitectureSignals = signalStore(
  withState({ count: 0 }),
  withMethods((store) => ({
    increment: () => patchState(store, (state) => ({ count: state.count + 1 })),
  })),
);

@Component({
  selector: 'app-prompt-160',
  standalone: true,
  imports: [],
  providers: [FeatureCounter, ArchitectureSignals],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly local = signal(0);
  readonly service = inject(FeatureCounter);
  readonly signals = inject(ArchitectureSignals);
  readonly redux = inject(Store);
  readonly classic = this.redux.selectSignal(
    (state: { architecture: number }) => state.architecture,
  );
  readonly increment = (n: number) => n + 1;
  incrementClassic() {
    this.redux.dispatch(incrementArchitecture());
  }
}
