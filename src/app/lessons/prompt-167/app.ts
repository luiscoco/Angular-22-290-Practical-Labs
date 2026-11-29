import { Component } from '@angular/core';

import {
  CdkDragDrop,
  DragDropModule,
  moveItemInArray,
  transferArrayItem,
} from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-prompt-167',
  standalone: true,
  imports: [DragDropModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  todo = ['Read lesson', 'Try the example'];
  done = ['Open workspace'];
  drop(event: CdkDragDrop<string[]>) {
    if (event.previousContainer === event.container)
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    else
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex,
      );
  }
  completeFirst() {
    const task = this.todo.shift();
    if (task) this.done.push(task);
  }
}
