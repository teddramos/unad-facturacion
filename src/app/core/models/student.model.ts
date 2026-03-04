export interface Student {
  id: string;
  name: string;
  cedula: string;
  carrera: string;
  semestre: string;
  email: string;
  tel: string;
  estado: 'Activo' | 'Inactivo' | 'Nuevo';
  balance: string;
}
