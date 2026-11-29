import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: '<header><h1>Angular server lessons</h1></header><main><router-outlet/></main>',
  styles: 'header{background:#11183d;color:white;padding:14px 24px}main{padding:25px}',
})
export class App {}
