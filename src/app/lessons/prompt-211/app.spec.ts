import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { Example } from './app';

describe('lesson behavior', () => {
  it('satisfies the documented contract', async () => {
    TestBed.configureTestingModule({ imports: [Example] });
    const fixture = TestBed.createComponent(Example);
    await fixture.whenStable();
    fixture.componentInstance.increment();
    await fixture.whenStable();
    expect(fixture.componentInstance.count()).toBe(1);
    expect(fixture.nativeElement.textContent).toContain('Count: 1');
  });
});
