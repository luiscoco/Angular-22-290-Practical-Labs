import { Routes } from '@angular/router';
export const routes: Routes = [
  {
    path: 'prompt-181',
    loadComponent: () => import('./lessons/prompt-181/app').then((m) => m.Example),
    title: 'SSR lesson 181',
  },
  {
    path: 'prompt-182/server',
    loadComponent: () => import('./lessons/prompt-182/app').then((m) => m.Example),
    data: { mode: 'server' },
    title: 'Hybrid rendering server',
  },
  {
    path: 'prompt-182/client',
    loadComponent: () => import('./lessons/prompt-182/app').then((m) => m.Example),
    data: { mode: 'client' },
    title: 'Hybrid rendering client',
  },
  {
    path: 'prompt-182/static',
    loadComponent: () => import('./lessons/prompt-182/app').then((m) => m.Example),
    data: { mode: 'static' },
    title: 'Hybrid rendering static',
  },
  {
    path: 'prompt-183/:id',
    loadComponent: () => import('./lessons/prompt-183/app').then((m) => m.Example),
    title: 'SSR lesson 183',
  },
  {
    path: 'prompt-184/server/:id',
    loadComponent: () => import('./lessons/prompt-184/app').then((m) => m.Example),
    data: { strategy: 'server' },
    title: 'Prerender fallback server',
  },
  {
    path: 'prompt-184/client/:id',
    loadComponent: () => import('./lessons/prompt-184/app').then((m) => m.Example),
    data: { strategy: 'client' },
    title: 'Prerender fallback client',
  },
  {
    path: 'prompt-184/none/:id',
    loadComponent: () => import('./lessons/prompt-184/app').then((m) => m.Example),
    data: { strategy: 'none' },
    title: 'Prerender fallback none',
  },
  {
    path: 'prompt-185',
    loadComponent: () => import('./lessons/prompt-185/app').then((m) => m.Example),
    title: 'SSR lesson 185',
  },
  {
    path: 'prompt-186',
    loadComponent: () => import('./lessons/prompt-186/app').then((m) => m.Example),
    title: 'SSR lesson 186',
  },
  {
    path: 'prompt-187',
    loadComponent: () => import('./lessons/prompt-187/app').then((m) => m.Example),
    title: 'SSR lesson 187',
  },
  {
    path: 'prompt-188',
    loadComponent: () => import('./lessons/prompt-188/app').then((m) => m.Example),
    title: 'SSR lesson 188',
  },
  {
    path: 'prompt-189',
    loadComponent: () => import('./lessons/prompt-189/app').then((m) => m.Example),
    title: 'SSR lesson 189',
  },
  {
    path: 'prompt-190',
    loadComponent: () => import('./lessons/prompt-190/app').then((m) => m.Example),
    title: 'SSR lesson 190',
  },
  {
    path: 'prompt-270',
    loadComponent: () => import('./lessons/prompt-270/app').then((m) => m.Example),
    title: 'SSR lesson 270',
  },
  {
    path: 'prompt-283',
    loadComponent: () => import('./lessons/prompt-283/app').then((m) => m.Example),
  },
  {
    path: 'prompt-284',
    loadComponent: () => import('./lessons/prompt-284/app').then((m) => m.Example),
  },
  {
    path: 'prompt-285',
    loadComponent: () => import('./lessons/prompt-285/app').then((m) => m.Example),
  },
  {
    path: 'prompt-286',
    loadComponent: () => import('./lessons/prompt-286/app').then((m) => m.Example),
  },
  { path: '', redirectTo: 'prompt-181', pathMatch: 'full' },
];
