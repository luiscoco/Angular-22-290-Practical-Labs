import { JsonPipe } from '@angular/common';
import { httpResource } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-prompt-069',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly user = httpResource<{ id: number; name: string }>(() => '/api/me');
  readonly orders = httpResource<{ id: number; total: number }[]>(() =>
    this.user.hasValue() ? '/api/orders?userId=' + this.user.value().id : undefined,
  );
}
