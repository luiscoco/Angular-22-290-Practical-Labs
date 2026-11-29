import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-prompt-268',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly outlet = signal(false);
  private readonly route = inject(ActivatedRoute);
  readonly tree = signal('Navigate to child first');
  inspect() {
    this.tree.set(
      JSON.stringify(
        this.route.snapshot.children.map((child) => ({
          path: child.routeConfig?.path,
          url: child.url.map((segment) => segment.path),
        })),
        null,
        2,
      ),
    );
  }
}
