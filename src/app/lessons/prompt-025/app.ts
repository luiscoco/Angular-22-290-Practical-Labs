import { Component } from '@angular/core';

@Component({
  selector: 'projected-card',
  template:
    '<section><header><ng-content select="[card-title]"/></header><div><ng-content/></div><footer><ng-content select="[card-actions]"/></footer></section>',
})
class ProjectedCard {}

@Component({
  selector: 'app-prompt-025',
  standalone: true,
  imports: [ProjectedCard],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
