import { Component } from '@angular/core';

import { IMAGE_LOADER, ImageLoaderConfig, NgOptimizedImage } from '@angular/common';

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
