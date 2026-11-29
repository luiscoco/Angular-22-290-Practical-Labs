import { Component, Injectable, inject, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
class SharedInspectionState {
  readonly count = signal(0);
}
@Component({
  selector: 'duplicate-scope-child',
  providers: [SharedInspectionState],
  template: '<section>Duplicate child count: {{state.count()}}</section>',
})
class DuplicateScopeChild {
  readonly state = inject(SharedInspectionState);
}
@Component({
  selector: 'shared-scope-child',
  template: '<section>Shared child count: {{state.count()}}</section>',
})
class SharedScopeChild {
  readonly state = inject(SharedInspectionState);
}

@Component({
  selector: 'app-prompt-267',
  standalone: true,
  imports: [DuplicateScopeChild, SharedScopeChild],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly state = inject(SharedInspectionState);
  readonly fixed = signal(false);
  readonly increment = (n: number) => n + 1;
}
