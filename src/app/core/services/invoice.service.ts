import { Injectable, signal } from '@angular/core';
import { InvoiceItem } from '../models/service.model';
import { Student } from '../models/student.model';
import { Invoice, Adjustment, PaymentMethod } from '../models/invoice.model';

@Injectable({ providedIn: 'root' })
export class InvoiceService {
  private counter = signal(48);
  readonly ITBIS = 0.18;

  nextNumber(): string {
    const n = this.counter();
    this.counter.update(v => v + 1);
    return 'FAC-2026-' + String(n).padStart(4, '0');
  }

  calculate(items: InvoiceItem[], disc: Adjustment, extra: Adjustment) {
    const subtotal = items.reduce((a, i) => a + i.price * i.qty, 0);
    const afterAdj = subtotal - disc.amount + extra.amount;
    const itbis    = afterAdj * this.ITBIS;
    const total    = afterAdj + itbis;
    return { subtotal, itbis, total };
  }

  build(
    student: Student,
    items: InvoiceItem[],
    disc: Adjustment,
    extra: Adjustment,
    cashier: string,
    payment: PaymentMethod
  ): Invoice {
    const { subtotal, itbis, total } = this.calculate(items, disc, extra);
    const change = payment.type === 'cash' && payment.amountPaid
      ? Math.max(0, payment.amountPaid - total)
      : 0;
    return {
      number: this.nextNumber(), date: new Date(), student, items,
      discount: disc, extraCharge: extra, subtotal, itbis, total,
      cashier, payment, change, status: 'paid'
    };
  }
}
