import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'transition-course-list',
  imports: [RouterLink],
  template:
    '<section><div style="view-transition-name:course-art;background:#e4d7ff;padding:20px;max-width:240px">Angular Signals</div><a routerLink="../details">Open course details</a></section>',
})
export class CourseList {}
