import { httpResource } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-prompt-188',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly catalog = httpResource<{ id: string; name: string }[]>(
    () => 'http://localhost:4300/api/public/catalog',
  );
}
