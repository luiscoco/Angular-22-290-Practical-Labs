import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-229',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly kind = signal('csr');
  readonly command = computed(() =>
    this.kind() === 'csr'
      ? 'docker build -f deploy/Dockerfile.static -t angular-course .'
      : 'docker build -f deploy/Dockerfile.ssr -t angular-course-ssr .',
  );
}
