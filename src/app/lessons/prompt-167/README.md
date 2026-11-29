# Prompt 167: Drag and drop

Build a Kanban board using Angular CDK DragDrop.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-167**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Tasks move between connected lanes and the alternative action provides a non-drag path.

![Application output](../../../../docs/screenshots/prompt-167.png)

## Concepts explained through this application

- **Drop list**: Define a lane.
- **Drag item**: Enable movement.
- **Transfer**: Move between arrays.

Drop events carry source and destination containers. Separate reorder/transfer operations update their arrays; CDK does not persist the board to a backend automatically.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';
import { from } from 'rxjs';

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
```

### Working template

```html
<h2>Kanban drag and drop</h2>
<button (click)="completeFirst()">Keyboard alternative: complete first task</button>
<div cdkDropListGroup class="board">
  <section cdkDropList [cdkDropListData]="todo" (cdkDropListDropped)="drop($event)">
    <h3>To do</h3>
    @for(task of todo;track task){
    <div class="task" cdkDrag>{{task}}</div>
    }
  </section>
  <section cdkDropList [cdkDropListData]="done" (cdkDropListDropped)="drop($event)">
    <h3>Done</h3>
    @for(task of done;track task){
    <div class="task" cdkDrag>{{task}}</div>
    }
  </section>
</div>
```

### Component styles

```css
.board {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}
.board section {
  min-height: 200px;
}
.task {
  padding: 14px;
  margin: 8px 0;
  background: #ede7ff;
  border-radius: 8px;
  cursor: grab;
}
```

## Try it step by step

1. Reorder tasks inside one lane.
2. Drag a task to the other lane.
3. Use the keyboard-accessible alternative action.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Assuming CDK automatically persists or provides every keyboard alternative.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://material.angular.dev/components/categories
- https://material.angular.dev/cdk/categories
