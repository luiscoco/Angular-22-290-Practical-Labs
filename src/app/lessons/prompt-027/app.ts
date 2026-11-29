import { NgTemplateOutlet } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-prompt-027',
  standalone: true,
  imports: [NgTemplateOutlet],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly people = ['Ada', 'Grace'];
}
