import { TestBed } from '@angular/core/testing';
import { Example } from './app';

describe('Tracked zoneless asynchronous work', () => {
  it('waits for the pending task and renders the completed Signal without forced detection', async () => {
    const fixture = TestBed.createComponent(Example);
    await fixture.whenStable();
    fixture.componentInstance.load();
    expect(fixture.componentInstance.status()).toBe('Loading');
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('[role="status"]').textContent).toBe(
      'Async lesson complete',
    );
  });
});
