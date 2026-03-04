import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { CommonModule, DatePipe, DecimalPipe, TitleCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../core/services/student.service';
import { ServicesCatalogService } from '../../core/services/services-catalog.service';
import { InvoiceService } from '../../core/services/invoice.service';
import { ToastService } from '../../core/services/toast.service';
import { Student } from '../../core/models/student.model';
import { UniversityService, InvoiceItem } from '../../core/models/service.model';
import { Invoice, PaymentMethod } from '../../core/models/invoice.model';
import { PaymentModalComponent } from '../../shared/payment-modal/payment-modal.component';

@Component({
  selector: 'app-cobros',
  standalone: true,
  imports: [CommonModule, FormsModule, DatePipe, DecimalPipe, TitleCasePipe, PaymentModalComponent],
  templateUrl: './cobros.component.html',
  styleUrls: ['./cobros.component.scss']
})
export class CobrosComponent implements OnInit {
  private studentSvc  = inject(StudentService);
  private catalogSvc  = inject(ServicesCatalogService);
  private invoiceSvc  = inject(InvoiceService);
  private toast       = inject(ToastService);

  today = new Date();
  studentQuery    = signal('');
  studentResults  = signal<Student[]>([]);
  selectedStudent = signal<Student | null>(null);
  allServices     = signal<UniversityService[]>([]);
  selectedItems   = signal<InvoiceItem[]>([]);
  filter          = signal<'all' | 'academic' | 'campus'>('all');
  serviceSearch   = signal('');
  discDesc = ''; discAmt = 0;
  extraDesc = ''; extraAmt = 0;
  discount  = signal({ description: '', amount: 0 });
  extra     = signal({ description: '', amount: 0 });

  paymentModalOpen  = signal(false);
  invoiceModalOpen  = signal(false);
  currentInvoice    = signal<Invoice | null>(null);
  showInvoicePanel  = signal(false);

  filteredServices = computed(() => {
    let svcs = this.allServices();
    if (this.filter() !== 'all') svcs = svcs.filter(s => s.category === this.filter());
    const q = this.serviceSearch().toLowerCase();
    if (q) svcs = svcs.filter(s => s.name.toLowerCase().includes(q));
    return svcs;
  });

  totals = computed(() =>
    this.invoiceSvc.calculate(this.selectedItems(), this.discount(), this.extra())
  );

  canGenerate = computed(() =>
    !!this.selectedStudent() && this.selectedItems().length > 0
  );

  ngOnInit() { this.catalogSvc.getAll().subscribe(s => this.allServices.set(s)); }

  onStudentSearch(q: string) {
    this.studentQuery.set(q);
    if (q.length < 2) { this.studentResults.set([]); return; }
    this.studentSvc.search(q).subscribe(r => this.studentResults.set(r));
  }

  selectStudent(s: Student) {
    this.selectedStudent.set(s); this.studentQuery.set(s.name); this.studentResults.set([]);
  }
  clearStudent() { this.selectedStudent.set(null); this.studentQuery.set(''); }

  isSelected(id: number) { return !!this.selectedItems().find(x => x.id === id); }

  toggleService(svc: UniversityService) {
    const idx = this.selectedItems().findIndex(x => x.id === svc.id);
    if (idx >= 0) this.selectedItems.update(items => items.filter(x => x.id !== svc.id));
    else this.selectedItems.update(items => [...items, { ...svc, qty: 1 }]);
  }

  removeItem(id: number) { this.selectedItems.update(items => items.filter(x => x.id !== id)); }

  applyDiscount() {
    if (this.discAmt > 0) {
      this.discount.set({ description: this.discDesc || 'Descuento', amount: this.discAmt });
      this.toast.show('🏷️ Descuento: RD$ ' + this.discAmt.toLocaleString());
      this.discDesc = ''; this.discAmt = 0;
    }
  }
  removeDiscount() { this.discount.set({ description: '', amount: 0 }); }

  applyExtra() {
    if (this.extraAmt > 0 && this.extraDesc) {
      this.extra.set({ description: this.extraDesc, amount: this.extraAmt });
      this.toast.show('➕ Cargo: RD$ ' + this.extraAmt.toLocaleString());
      this.extraDesc = ''; this.extraAmt = 0;
    }
  }
  removeExtra() { this.extra.set({ description: '', amount: 0 }); }

  openPayment() {
    if (!this.canGenerate()) return;
    this.paymentModalOpen.set(true);
  }

  onPaymentConfirmed(payment: PaymentMethod) {
    this.paymentModalOpen.set(false);
    const inv = this.invoiceSvc.build(
      this.selectedStudent()!, this.selectedItems(),
      this.discount(), this.extra(), 'Carlos Aquino', payment
    );
    this.currentInvoice.set(inv);
    this.invoiceModalOpen.set(true);
    this.toast.show(payment.icon + ' Pago registrado: ' + payment.label);
  }

  onPaymentCancelled() { this.paymentModalOpen.set(false); }

  printInvoice() {
    const content = document.getElementById('pdf-preview')?.innerHTML ?? '';
    const w = window.open('', '_blank', 'width=720,height=960');
    if (!w) return;
    w.document.write(this.buildPrintHtml(content));
    w.document.close(); w.onload = () => w.print();
  }

  confirmInvoice() {
    this.toast.show('✅ Factura guardada exitosamente');
    this.invoiceModalOpen.set(false); this.reset();
  }

  reset() {
    this.selectedStudent.set(null); this.selectedItems.set([]);
    this.discount.set({ description: '', amount: 0 });
    this.extra.set({ description: '', amount: 0 });
    this.studentQuery.set(''); this.showInvoicePanel.set(false);
  }

  fmt(n: number) { return 'RD$ ' + n.toLocaleString('es-DO', { minimumFractionDigits: 2 }); }
  fmtDate(d: Date) { return d.toLocaleDateString('es-DO', { day:'2-digit', month:'long', year:'numeric' }); }

  paymentBadgeClass(type: string): string {
    const map: Record<string, string> = {
      cash: 'chip-green', transfer: 'chip-blue',
      credit_card: 'chip-purple', debit_card: 'chip-blue',
      paypal: 'chip-blue', apple_pay: 'chip-dark', google_pay: 'chip-amber'
    };
    return map[type] ?? 'chip-green';
  }

  private buildPrintHtml(content: string): string {
    return `<!DOCTYPE html><html><head><title>Factura UNAD</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet">
    <style>
      body{font-family:Inter,sans-serif;padding:24px;color:#333;max-width:680px;margin:0 auto}
      .pdf-header{display:flex;align-items:flex-start;gap:14px;border-bottom:3px solid #2e7d32;padding-bottom:16px;margin-bottom:18px}
      .pdf-logo{width:48px;height:48px;background:#1b5e20;border-radius:11px;display:flex;align-items:center;justify-content:center;font-size:22px}
      .pdf-org h2{font-size:14px;font-weight:800;color:#1b5e20}.pdf-org p{font-size:11px;color:#666;margin-top:2px}
      .inv-num-box{margin-left:auto;text-align:right}.inv-num-val{font-size:18px;font-weight:800;color:#1b5e20}.inv-num-dt{font-size:11px;color:#999}
      .meta-grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;margin-bottom:18px}
      .meta-block label{font-size:10px;color:#999;text-transform:uppercase;display:block;margin-bottom:3px;margin-top:7px}
      .meta-block p{font-size:12px;font-weight:600}.right-block{text-align:right}
      table{width:100%;border-collapse:collapse;margin-bottom:16px}
      th{background:#2e7d32;color:#fff;padding:8px 10px;text-align:left;font-size:11px;font-weight:700}
      td{padding:8px 10px;border-bottom:1px solid #f1f5f9;font-size:12px}
      tr:nth-child(even) td{background:#f8fafc}.right{text-align:right}.bold-td{font-weight:600}
      .muted-td{color:#777}.disc-row td{color:#22c55e}.extra-row td{color:#f59e0b}
      .pdf-totals{display:flex;justify-content:flex-end}.totals-box{min-width:220px}
      .pt-row{display:flex;justify-content:space-between;padding:3px 0;font-size:12px;color:#666}
      .green-row{color:#22c55e}.amber-row{color:#f59e0b}.muted-row{color:#aaa;font-size:11px}
      .pt-final{display:flex;justify-content:space-between;border-top:2px solid #2e7d32;padding-top:8px;margin-top:6px;font-size:15px;font-weight:800;color:#1b5e20}
      .payment-section{margin-top:16px;padding:14px;background:#f0fdf4;border:1.5px solid #bbf7d0;border-radius:10px}
      .payment-title{font-size:12px;font-weight:700;color:#166534;margin-bottom:8px;text-transform:uppercase;letter-spacing:.5px}
      .payment-row{display:flex;justify-content:space-between;font-size:12px;color:#166534;padding:2px 0}
      .change-row{font-weight:700;font-size:13px;color:#15803d;border-top:1px solid #bbf7d0;padding-top:6px;margin-top:4px}
      .pdf-footer{margin-top:18px;padding-top:12px;border-top:1px solid #e2e8f0;text-align:center;font-size:10px;color:#aaa}
      .green-txt{color:#2e7d32;font-weight:600}
    </style></head><body>${content}</body></html>`;
  }
}
