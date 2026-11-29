import { Component, Pipe, signal, PipeTransform } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Pipe({ name: 'courseTitle', pure: true })
class CourseTitlePipe implements PipeTransform {
  transform(value: string) {
    return value
      .split(' ')
      .map((word) => (word ? word[0].toUpperCase() + word.slice(1) : ''))
      .join(' ');
  }
}

@Component({
  selector: 'app-prompt-086',
  standalone: true,
  imports: [CourseTitlePipe, FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly title = signal('learn angular signals');
}
