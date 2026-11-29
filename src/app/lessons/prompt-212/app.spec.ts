import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { Example } from './app';

describe('lesson behavior', () => {
  it('satisfies the documented contract', async () => {
    TestBed.configureTestingModule({ imports: [Example] });
    const fixture = TestBed.createComponent(Example);
    await fixture.whenStable();
    fixture.nativeElement.querySelector('button').click();
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Saved from child');
  });
});
