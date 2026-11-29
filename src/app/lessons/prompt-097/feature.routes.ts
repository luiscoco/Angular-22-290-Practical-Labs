import { Component } from '@angular/core';
import { Routes } from '@angular/router';
@Component({
  selector: 'course-file-97-0',
  template: '<section><h3>Lazy route group loaded</h3></section>',
})
class FeatureHome {}
export const FEATURE_ROUTES: Routes = [{ path: '', component: FeatureHome }];
