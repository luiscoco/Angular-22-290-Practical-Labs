import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { expect, it } from 'vitest';
import { Example } from './app';
it('requests and renders tags', async () => {
  TestBed.configureTestingModule({
    imports: [Example],
    providers: [provideHttpClient(), provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(Example);
  fixture.componentInstance.load();
  const http = TestBed.inject(HttpTestingController);
  const request = http.expectOne('/api/tags');
  expect(request.request.method).toBe('GET');
  request.flush(['Tested']);
  await fixture.whenStable();
  expect(fixture.nativeElement.textContent).toContain('Tested');
  http.verify();
});
