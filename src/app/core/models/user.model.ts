export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'cajero' | 'supervisor';
  extension?: string;
  cedula?: string;
  phone?: string;
}
