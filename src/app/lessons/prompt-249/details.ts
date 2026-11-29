import { Component, input } from '@angular/core';
@Component({
  selector: 'resource-role-details',
  template: '<section><h3>Dependent details</h3><p>{{details().message}}</p></section>',
})
export class Details {
  readonly details = input.required<{ message: string }>();
}
