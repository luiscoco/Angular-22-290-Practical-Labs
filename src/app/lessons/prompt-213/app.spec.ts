import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { Example } from './app';

describe('lesson behavior', () => {
  it('satisfies the documented contract', async () => {
    TestBed.configureTestingModule({ imports: [Example] });
    const fixture = TestBed.createComponent(Example);
    await fixture.whenStable();
    expect(fixture.componentInstance.total()).toBe(24);
    fixture.componentInstance.quantity.set(3);
    await fixture.whenStable();
    expect(fixture.componentInstance.total()).toBe(36);
    expect(fixture.nativeElement.textContent).toContain('36.00');
  });
});
