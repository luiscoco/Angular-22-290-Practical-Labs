import { TestBed } from '@angular/core/testing';
import { expect, it } from 'vitest';
import { CourseUiCounter } from '../public-api';
it('preserves the exported counter model contract', async () => {
  TestBed.configureTestingModule({ imports: [CourseUiCounter] });
  const fixture = TestBed.createComponent(CourseUiCounter);
  fixture.componentRef.setInput('value', 4);
  await fixture.whenStable();
  fixture.nativeElement.querySelector('button').click();
  await fixture.whenStable();
  expect(fixture.componentInstance.value()).toBe(5);
});
