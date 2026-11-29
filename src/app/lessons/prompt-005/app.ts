import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';

import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-prompt-005',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly config = environment;
}
