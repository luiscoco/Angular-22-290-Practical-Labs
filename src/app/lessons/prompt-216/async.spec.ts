import { TestBed } from '@angular/core/testing';
import { filter, firstValueFrom, take } from 'rxjs';
import { expect, it } from 'vitest';
import { Example } from './app';
it('waits for asynchronous validation and rejects a taken username', async () => {
  TestBed.configureTestingModule({ imports: [Example] });
  const fixture = TestBed.createComponent(Example);
  await fixture.whenStable();
  const control = fixture.componentInstance.username;
  control.setValue('taken');
  expect(control.pending).toBe(true);
  await firstValueFrom(
    control.statusChanges.pipe(
      filter((status) => status !== 'PENDING'),
      take(1),
    ),
  );
  expect(control.hasError('taken')).toBe(true);
  control.setValue('new-student');
  await firstValueFrom(
    control.statusChanges.pipe(
      filter((status) => status !== 'PENDING'),
      take(1),
    ),
  );
  expect(control.valid).toBe(true);
});
