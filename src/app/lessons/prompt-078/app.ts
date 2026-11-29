import {
  Component,
  Injectable,
  Injector,
  inject,
  runInInjectionContext,
  signal,
} from '@angular/core';

@Injectable({ providedIn: 'root' })
class MessageService {
  readonly text = 'Resolved through the captured injector';
}

@Component({
  selector: 'app-prompt-078',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly owner = inject(Injector);
  readonly result = signal('Not resolved');
  resolve() {
    this.result.set(runInInjectionContext(this.owner, () => inject(MessageService).text));
  }
}
