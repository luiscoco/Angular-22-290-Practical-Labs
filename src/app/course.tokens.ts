import { InjectionToken, signal } from '@angular/core';
export const COURSE_TITLE = new InjectionToken<string>('COURSE_TITLE');
export const BOOT_STATUS = signal('Not initialized');
