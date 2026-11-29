import { Component } from '@angular/core';

import { BOOT_STATUS } from '../../course.tokens';

@Component({
  selector: 'app-prompt-079',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly status = BOOT_STATUS;
}
