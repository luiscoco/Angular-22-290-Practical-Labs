import { Injectable } from '@angular/core';
@Injectable({ providedIn: 'root' })
export class ReportExporter {
  export() {
    return 'Report exporter loaded on demand';
  }
}
