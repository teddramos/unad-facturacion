import { Student } from './student.model';
import { InvoiceItem } from './service.model';

export interface Adjustment {
  description: string;
  amount: number;
}

export type PaymentMethodType =
  | 'cash'
  | 'transfer'
  | 'credit_card'
  | 'debit_card'
  | 'paypal'
  | 'apple_pay'
  | 'google_pay';

export interface PaymentMethod {
  type: PaymentMethodType;
  label: string;
  icon: string;
  amountPaid?: number;
  reference?: string;
  cardLast4?: string;
  cardBrand?: string;
  bankName?: string;
  email?: string;
}

export interface Invoice {
  number: string;
  date: Date;
  student: Student;
  items: InvoiceItem[];
  discount: Adjustment;
  extraCharge: Adjustment;
  subtotal: number;
  itbis: number;
  total: number;
  cashier: string;
  payment: PaymentMethod;
  change?: number;
  status: 'paid' | 'pending' | 'cancelled';
}
