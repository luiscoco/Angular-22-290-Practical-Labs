import { Component, SecurityContext, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-prompt-202',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly html = signal(
    '<h3>Course notice</h3><script>alert(1)</script><a href="javascript:alert(1)">Unsafe link</a>',
  );
  private readonly sanitizer = inject(DomSanitizer);
  readonly cleaned = computed(
    () => this.sanitizer.sanitize(SecurityContext.HTML, this.html()) ?? '',
  );
}
