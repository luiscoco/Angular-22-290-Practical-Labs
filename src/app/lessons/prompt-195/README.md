# Prompt 195: Image optimization

Use NgOptimizedImage, responsive images, lazy loading, and priority hints.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-195**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The hero receives priority, the lower poster loads lazily and responsive sources use actual width variants.

![Application output](../../../../docs/screenshots/prompt-195.png)

## Concepts explained through this application

- **Dimensions**: Reserve space.
- **Priority**: Favor the LCP image.
- **Responsive image**: Match layout size.

NgOptimizedImage supplies loading hints and validates intrinsic dimensions. A local loader maps explicit responsive widths to real prepared WebP files; CSS adapts layout while the browser selects an appropriate source.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';
import { from } from 'rxjs';

import { NgOptimizedImage, IMAGE_LOADER, ImageLoaderConfig } from '@angular/common';

@Component({
  selector: 'app-prompt-195',
  standalone: true,
  imports: [NgOptimizedImage],
  providers: [
    {
      provide: IMAGE_LOADER,
      useValue: (config: ImageLoaderConfig) =>
        '/images/' + config.src + '-' + (config.width ?? 1536) + '.webp',
    },
  ],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
```

### Working template

```html
<h2>Optimized image loading</h2>
<img
  ngSrc="course"
  ngSrcset="384w,768w,1536w"
  sizes="(max-width:800px) 100vw,800px"
  width="1536"
  height="1024"
  priority
  alt="Angular course installation poster"
/>
<div style="height:65vh">Scroll to the lazy image.</div>
<img
  ngSrc="lesson"
  ngSrcset="384w,768w,1536w"
  sizes="(max-width:800px) 100vw,800px"
  width="1536"
  height="1024"
  alt="Lazy-loaded Angular course poster"
/>
```

### Component styles

```css
img {
  display: block;
  max-width: 800px;
  width: 100%;
  height: auto;
  border-radius: 10px;
}
```

## Try it step by step

1. Inspect the priority image request and reserved layout dimensions.
2. Resize and compare the chosen responsive WebP width.
3. Scroll to load the lower image; use npm run images to regenerate the supplied variants.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Marking every image priority and competing with the actual LCP image.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/image-optimization
