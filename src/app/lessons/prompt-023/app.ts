import { Component, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'emulated-sample',
  template: '<p class="sample">Emulated child</p>',
  styles: '.sample{color:purple;font-weight:bold}',
})
class EmulatedSample {}
@Component({
  selector: 'shadow-sample',
  encapsulation: ViewEncapsulation.ShadowDom,
  template: '<p class="sample">Shadow child</p>',
  styles: '.sample{color:green;font-weight:bold}',
})
class ShadowSample {}

@Component({
  selector: 'app-prompt-023',
  standalone: true,
  imports: [EmulatedSample, ShadowSample],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
