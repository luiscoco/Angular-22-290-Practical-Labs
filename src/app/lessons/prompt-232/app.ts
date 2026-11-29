import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-232',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly skill = signal('angular-developer');
  readonly command = computed(() => 'npx skills add angular/skills --skill ' + this.skill());
  readonly task = signal('Create an accessible Signal Forms profile editor');
}
