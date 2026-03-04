export interface UniversityService {
  id: number;
  name: string;
  price: number;
  icon: string;
  category: 'academic' | 'campus';
  description: string;
}

export interface InvoiceItem extends UniversityService {
  qty: number;
}
