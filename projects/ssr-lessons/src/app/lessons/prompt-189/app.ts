import { Component, DOCUMENT, inject, OnInit, OnDestroy } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-prompt-189',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example implements OnInit, OnDestroy {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private canonical?: HTMLLinkElement;
  private structured?: HTMLScriptElement;
  ngOnInit() {
    this.title.setTitle('Signals course | Angular learning studio');
    this.meta.updateTag({
      name: 'description',
      content: 'A practical course about Angular Signals.',
    });
    const canonical =
      this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]') ??
      this.document.createElement('link');
    this.canonical = canonical;
    canonical.rel = 'canonical';
    canonical.href = 'https://example.edu/courses/signals';
    this.document.head.appendChild(canonical);
    const script =
      this.document.querySelector<HTMLScriptElement>('#course-structured-data') ??
      this.document.createElement('script');
    this.structured = script;
    script.id = 'course-structured-data';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: 'Angular Signals',
    }).replace(/</g, '\\u003c');
    this.document.head.appendChild(script);
  }
  ngOnDestroy() {
    this.canonical?.parentNode?.removeChild(this.canonical);
    this.structured?.parentNode?.removeChild(this.structured);
  }
}
