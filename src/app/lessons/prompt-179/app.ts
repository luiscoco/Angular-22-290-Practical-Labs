import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';

import { Grid, GridCell, GridRow } from '@angular/aria/grid';
import { Tree, TreeItem, TreeItemGroup } from '@angular/aria/tree';

@Component({
  selector: 'app-prompt-179',
  standalone: true,
  imports: [Tree, TreeItem, TreeItemGroup, Grid, GridRow, GridCell, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly selected = signal<string[]>([]);
}
