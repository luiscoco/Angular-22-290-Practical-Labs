# Prompt 232: Angular Agent Skills

Install and use the official angular-developer and angular-new-app skills.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-232**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Students can select the correct official skill and create a concrete, testable coding brief.

![Application output](../../../../docs/screenshots/prompt-232.png)

## Concepts explained through this application

- **angular-developer**: Framework guidance.
- **angular-new-app**: Scaffold guidance.
- **Review**: Verify generated changes.

Skills supply instructions to an agent rather than adding Angular runtime capabilities. The exercise produces an explicit task and acceptance criteria; generated code still needs human review and execution.

### Working TypeScript

This is the example component source.

```typescript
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
```

### Working template

```html
<h2>Agent skill exercise brief</h2>
<label
  >Official skill<select [ngModel]="skill()" (ngModelChange)="skill.set($event)">
    <option>angular-developer</option>
    <option>angular-new-app</option>
  </select></label
>
<pre>{{command()}}</pre>
<label
  >Reviewable task<textarea [ngModel]="task()" (ngModelChange)="task.set($event)"></textarea>
</label>
<section>
  <h3>Review criteria</h3>
  <p>{{task()}}</p>
  <ul>
    <li>Use the installed framework version.</li>
    <li>Check accessibility and strict template compilation.</li>
    <li>Run focused behavioral tests and inspect the diff.</li>
  </ul>
</section>
```

## Try it step by step

1. Read the official skill repository before installing.
2. Run the displayed command in a disposable exercise workspace.
3. Give the agent the brief, then review and test its output.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Assuming installing a skill automatically runs or verifies an entire application.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/ai/agent-skills
- https://github.com/angular/skills
