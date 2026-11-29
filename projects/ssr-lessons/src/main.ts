import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config';
if (new URL(location.href).searchParams.get('breakHydration') === '1') {
  const target = document.querySelector('#hydration-target');
  if (target) {
    const broken = document.createElement('h4');
    broken.textContent = 'Premature DOM mutation';
    target.replaceChildren(broken);
  }
}
bootstrapApplication(App, appConfig).catch((error) => console.error(error));
