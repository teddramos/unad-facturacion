import { Component, Input, Output, EventEmitter, signal, computed, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PaymentMethod, PaymentMethodType } from '../../core/models/invoice.model';

export interface PaymentOption {
  type: PaymentMethodType;
  label: string;
  icon: string;
  description: string;
}

@Component({
  selector: 'app-payment-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payment-modal.component.html',
  styleUrls: ['./payment-modal.component.scss']
})
export class PaymentModalComponent implements OnChanges {
  @Input() open = false;
  @Input() total = 0;
  @Output() confirmed = new EventEmitter<PaymentMethod>();
  @Output() cancelled = new EventEmitter<void>();

  selected  = signal<PaymentMethodType>('cash');
  cashGiven = signal(0);
  reference = signal('');
  cardLast4 = signal('');
  cardBrand = signal('visa');
  bankName  = signal('');
  email     = signal('');
  processing = signal(false);

  ngOnChanges() {
    if (this.open) {
      this.selected.set('cash');
      this.cashGiven.set(Math.ceil(this.total / 100) * 100);
      this.reference.set('');
      this.cardLast4.set('');
      this.bankName.set('');
      this.email.set('');
      this.processing.set(false);
    }
  }

  change = computed(() => {
    if (this.selected() === 'cash') {
      return Math.max(0, this.cashGiven() - this.total);
    }
    return 0;
  });

  canConfirm = computed(() => {
    switch (this.selected()) {
      case 'cash':        return this.cashGiven() >= this.total;
      case 'transfer':    return this.reference().length >= 4;
      case 'credit_card':
      case 'debit_card':  return this.cardLast4().length === 4;
      case 'paypal':      return this.email().includes('@');
      case 'apple_pay':
      case 'google_pay':  return true;
      default:            return false;
    }
  });

  options: PaymentOption[] = [
    { type: 'cash',        label: 'Efectivo',            icon: '💵', description: 'Pago en efectivo en caja' },
    { type: 'transfer',    label: 'Transferencia',       icon: '🏦', description: 'Transferencia bancaria' },
    { type: 'credit_card', label: 'Tarjeta Crédito',    icon: '💳', description: 'Visa, Mastercard, AMEX' },
    { type: 'debit_card',  label: 'Tarjeta Débito',     icon: '💳', description: 'Tarjeta de débito' },
    { type: 'paypal',      label: 'PayPal',              icon: '🅿️', description: 'Pago con cuenta PayPal' },
    { type: 'apple_pay',   label: 'Apple Pay',           icon: '🍎', description: 'Touch/Face ID' },
    { type: 'google_pay',  label: 'Google Pay',          icon: '🔵', description: 'Pago rápido Google' },
  ];

  get selectedOption() { return this.options.find(o => o.type === this.selected())!; }

  suggestedAmounts = computed(() => {
    const t = this.total;
    const rounded = Math.ceil(t / 100) * 100;
    return [rounded, rounded + 100, rounded + 200, rounded + 500]
      .filter((v, i, a) => a.indexOf(v) === i)
      .slice(0, 4);
  });

  async confirm() {
    if (!this.canConfirm()) return;
    this.processing.set(true);
    await new Promise(r => setTimeout(r, 1200)); // simulate processing
    const pm: PaymentMethod = {
      type:      this.selected(),
      label:     this.selectedOption.label,
      icon:      this.selectedOption.icon,
      amountPaid: this.selected() === 'cash' ? this.cashGiven() : this.total,
      reference:  this.reference() || undefined,
      cardLast4:  this.cardLast4() || undefined,
      cardBrand:  ['credit_card','debit_card'].includes(this.selected()) ? this.cardBrand() : undefined,
      bankName:   this.bankName() || undefined,
      email:      this.email() || undefined,
    };
    this.processing.set(false);
    this.confirmed.emit(pm);
  }

  cancel() { this.cancelled.emit(); }

  fmt(n: number) { return 'RD$ ' + n.toLocaleString('es-DO', { minimumFractionDigits: 2 }); }
}
