import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { variantEnabled } from './lesson.routes';
@Component({
  selector: 'app-prompt-277',
  imports: [RouterOutlet],
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly enabled = variantEnabled;
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  async open() {
    await this.router.navigate(['./'], { relativeTo: this.route });
    await this.router.navigate(['variant'], { relativeTo: this.route });
  }
}
