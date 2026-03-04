import { Injectable, signal } from '@angular/core';

export interface ToastMsg { id: number; text: string; type: 'success'|'error'|'info'; }

@Injectable({ providedIn: 'root' })
export class ToastService {
  private _msgs = signal<ToastMsg[]>([]);
  readonly msgs = this._msgs.asReadonly();
  private next = 0;

  show(text: string, type: ToastMsg['type'] = 'success', duration = 3000) {
    const id = this.next++;
    this._msgs.update(m => [...m, { id, text, type }]);
    setTimeout(() => this._msgs.update(m => m.filter(x => x.id !== id)), duration);
  }
}
