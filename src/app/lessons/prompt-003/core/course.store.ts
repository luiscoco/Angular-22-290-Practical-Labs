import { Injectable, signal } from '@angular/core';
@Injectable({ providedIn: 'root' })
export class CourseStore {
  readonly courses = signal([{ id: 1, title: 'Angular fundamentals' }]);
  add() {
    this.courses.update((xs) => [...xs, { id: xs.length + 1, title: 'New course' }]);
  }
}
