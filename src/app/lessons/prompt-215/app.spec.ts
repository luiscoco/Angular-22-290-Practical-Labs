import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { expect, it } from 'vitest';
import { Example } from './app';
it('binds a route parameter into the component input', async () => {
  TestBed.configureTestingModule({
    providers: [
      provideRouter([{ path: 'course/:id', component: Example }], withComponentInputBinding()),
    ],
  });
  const harness = await RouterTestingHarness.create();
  await harness.navigateByUrl('/course/routing', Example);
  expect(harness.routeNativeElement?.textContent).toContain('Course ID: routing');
});
