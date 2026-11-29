import { inject } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { expect, it } from 'vitest';
import { Example } from './app';
it('redirects a denied route and resolves data for the activated destination', async () => {
  TestBed.configureTestingModule({
    providers: [
      provideRouter(
        [
          {
            path: 'blocked',
            component: Example,
            canActivate: [() => inject(Router).parseUrl('/course/allowed')],
          },
          {
            path: 'course/:id',
            component: Example,
            resolve: { marker: () => 'resolved course data' },
          },
        ],
        withComponentInputBinding(),
      ),
    ],
  });
  const harness = await RouterTestingHarness.create();
  await harness.navigateByUrl('/blocked', Example);
  expect(TestBed.inject(Router).url).toBe('/course/allowed');
  expect(harness.routeDebugElement?.injector.get(ActivatedRoute).snapshot.data['marker']).toBe(
    'resolved course data',
  );
});
