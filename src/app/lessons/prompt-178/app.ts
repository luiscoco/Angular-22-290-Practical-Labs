import { Component, signal } from '@angular/core';

import { Tab, TabContent, TabList, TabPanel, Tabs } from '@angular/aria/tabs';

@Component({
  selector: 'app-prompt-178',
  standalone: true,
  imports: [Tabs, TabList, Tab, TabPanel, TabContent],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly selected = signal<string | undefined>('overview');
}
