import { Component, InjectionToken, inject } from '@angular/core';
const OWNER = new InjectionToken<string>('OWNER');
const MISSING = new InjectionToken<string>('MISSING');
@Component({
  selector: 'lookup-child',
  providers: [{ provide: OWNER, useValue: 'child' }],
  template:
    '<p>Self: {{self}}</p><p>Parent: {{parent}}</p><p>Optional missing: {{missing === null ? "null" : missing}}</p>',
})
class LookupChild {
  readonly self = inject(OWNER, { self: true });
  readonly parent = inject(OWNER, { skipSelf: true });
  readonly missing = inject(MISSING, { optional: true });
}
@Component({
  selector: 'lookup-parent',
  providers: [{ provide: OWNER, useValue: 'parent' }],
  imports: [LookupChild],
  template: '<lookup-child/>',
})
class LookupParent {}
@Component({
  selector: 'app-prompt-288',
  imports: [LookupParent],
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
