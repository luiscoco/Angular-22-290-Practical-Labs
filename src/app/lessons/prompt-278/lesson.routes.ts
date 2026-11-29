import { Component } from '@angular/core';
import { Routes } from '@angular/router';
@Component({ template: '<p>Resolver content</p>' })
class Content {}
@Component({ template: '<p role="status">Navigation recovered from resolver failure</p>' })
class Recovered {}
export const routes: Routes = [
  {
    path: 'broken',
    component: Content,
    resolve: {
      data: () => {
        throw new Error('Controlled resolver failure');
      },
    },
  },
  { path: 'recovered', component: Recovered },
];
