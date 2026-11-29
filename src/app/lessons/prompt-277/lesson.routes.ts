import { Component, signal } from '@angular/core';
import { Routes } from '@angular/router';
export const variantEnabled = signal(false);
@Component({ template: '<p>Advanced variant selected</p>' })
class Advanced {}
@Component({ template: '<p>Standard variant selected</p>' })
class Standard {}
export const routes: Routes = [
  { path: 'variant', canMatch: [() => variantEnabled()], component: Advanced },
  { path: 'variant', component: Standard },
];
