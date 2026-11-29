import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { expect, it } from 'vitest';
import { classroomInterceptor } from '../../http-support';
it('adds the classroom header only to the intended API request', () => {
  TestBed.configureTestingModule({
    providers: [
      provideHttpClient(withInterceptors([classroomInterceptor])),
      provideHttpClientTesting(),
    ],
  });
  const client = TestBed.inject(HttpClient),
    http = TestBed.inject(HttpTestingController);
  client.get('/api/echo?lesson=114').subscribe();
  const request = http.expectOne('/api/echo?lesson=114');
  expect(request.request.headers.get('X-Course-Lesson')).toBe('114');
  request.flush({});
  client.get('/unrelated').subscribe();
  const unrelated = http.expectOne('/unrelated');
  expect(unrelated.request.headers.has('X-Course-Lesson')).toBe(false);
  unrelated.flush({});
  http.verify();
});
