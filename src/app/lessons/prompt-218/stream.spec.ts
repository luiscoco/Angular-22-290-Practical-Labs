import { TestScheduler } from 'rxjs/testing';
import { expect, it } from 'vitest';
import { doubleValues } from './stream';
it('preserves timing while doubling each emission', () => {
  new TestScheduler((actual, expected) => expect(actual).toEqual(expected)).run(
    ({ cold, expectObservable }) => {
      expectObservable(cold('-a--b-|', { a: 2, b: 4 }).pipe(doubleValues)).toBe('-a--b-|', {
        a: 4,
        b: 8,
      });
    },
  );
});
