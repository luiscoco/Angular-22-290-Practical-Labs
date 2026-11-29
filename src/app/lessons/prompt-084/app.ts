import {
  Component,
  Directive,
  TemplateRef,
  ViewContainerRef,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';

@Directive({ selector: '[courseIf]' })
class CourseIf {
  readonly template = inject(TemplateRef<unknown>);
  readonly container = inject(ViewContainerRef);
  readonly courseIf = input(false);
  constructor() {
    effect(() => {
      this.container.clear();
      if (this.courseIf()) this.container.createEmbeddedView(this.template);
    });
  }
}

@Component({
  selector: 'app-prompt-084',
  standalone: true,
  imports: [CourseIf],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly allowed = signal(false);
}
