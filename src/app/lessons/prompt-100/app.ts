import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'course-internal-100-1',
  template: '<section><h3>Known home page</h3></section>',
})
export class KnownPage {}
@Component({
  selector: 'course-internal-100-2',
  template:
    '<section role="alert"><h3>Feature page not found</h3><p>The URL did not match a configured child.</p></section>',
})
export class MissingPage {}

@Component({
  selector: 'app-prompt-100',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
