import { Injectable } from '@angular/core';
@Injectable({ providedIn: 'root' })
export class ReportExporter {
  export() {
    return Array.from({ length: 20000 }, (_, i) => 20000 - i).sort((a, b) => a - b).length;
  }
}
