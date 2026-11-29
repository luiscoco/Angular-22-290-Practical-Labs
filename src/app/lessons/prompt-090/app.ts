import { Component, ElementRef, Injector, inject, input, viewChild } from '@angular/core';

import { createCustomElement } from '@angular/elements';
@Component({ selector: 'element-greeting', template: '<section>Hello, {{name()}}!</section>' })
class ElementGreeting {
  readonly name = input('student');
}

@Component({
  selector: 'app-prompt-090',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly host = viewChild.required<ElementRef<HTMLElement>>('host');
  readonly injector = inject(Injector);
  register() {
    if (!customElements.get('course-greeting'))
      customElements.define(
        'course-greeting',
        createCustomElement(ElementGreeting, { injector: this.injector }),
      );
    const element = document.createElement('course-greeting');
    element.setAttribute('name', 'Udemy student');
    this.host().nativeElement.replaceChildren(element);
  }
}
