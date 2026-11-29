import { JsonPipe } from '@angular/common';
import { httpResource } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-prompt-068',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly names = httpResource(() => '/api/products', {
    parse: (raw: unknown) => {
      if (!Array.isArray(raw)) throw new Error('Expected product array');
      return raw.map((item) => {
        if (
          typeof item !== 'object' ||
          item === null ||
          !('name' in item) ||
          typeof item.name !== 'string'
        )
          throw new Error('Invalid product');
        return item.name.toUpperCase();
      });
    },
  });
}
