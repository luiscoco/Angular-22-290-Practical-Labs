import { Component } from '@angular/core';

@Component({
  selector: 'app-prompt-203',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly policy =
    "default-src 'self'; script-src 'self'; style-src 'self' 'nonce-<per-response-nonce>'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; require-trusted-types-for 'script'; trusted-types angular angular#bundler;";
}
