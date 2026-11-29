import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormArray, FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-136',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly items = new FormArray([new FormControl('Book', { nonNullable: true })]);
  add() {
    this.items.push(new FormControl('', { nonNullable: true }));
  }
  remove(index: number) {
    this.items.removeAt(index);
  }
}
