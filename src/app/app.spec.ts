import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, expect, it } from 'vitest';
import { App } from './app';
describe('learning studio', () => {
  it('offers a searchable lesson catalogue', async () => {
    TestBed.configureTestingModule({ imports: [App], providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Practical Learning Studio');
    fixture.componentInstance.query.set('Generics');
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('nav a').length).toBeGreaterThan(0);
  });
});
