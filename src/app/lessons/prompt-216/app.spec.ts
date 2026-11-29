import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { Example } from './app';

describe('lesson behavior', () => {
  it('satisfies the documented contract', async () => {
    TestBed.configureTestingModule({ imports: [Example] });
    const fixture = TestBed.createComponent(Example);
    await fixture.whenStable();
    const app = fixture.componentInstance;
    expect(app.email.valid).toBe(false);
    app.email.setValue('ada@example.com');
    expect(app.email.valid).toBe(true);
    app.account.set({ name: 'Ada' });
    await fixture.whenStable();
    expect(app.fields.name().valid()).toBe(true);
  });
});
