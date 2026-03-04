import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { UniversityService } from '../models/service.model';

export const SERVICES_CATALOG: UniversityService[] = [
  { id:1,  name:'Matrícula Semestral',    price:5000, icon:'🎓', category:'academic', description:'Registro semestral' },
  { id:2,  name:'Uso de Laboratorios',    price:3000, icon:'🔬', category:'academic', description:'Acceso a laboratorios' },
  { id:3,  name:'Residencia Estudiantil', price:8000, icon:'🏠', category:'campus',   description:'Dormitorio mensual' },
  { id:4,  name:'Lavandería',             price:2000, icon:'👕', category:'campus',   description:'Servicio lavandería' },
  { id:5,  name:'Biblioteca Digital',     price:1000, icon:'📚', category:'academic', description:'Acceso digital' },
  { id:6,  name:'Cafetería (Plan)',        price:4500, icon:'🍽️', category:'campus',   description:'Plan alimentario' },
  { id:7,  name:'Actividades Deportivas', price:1500, icon:'⚽', category:'campus',   description:'Acceso deportivo' },
  { id:8,  name:'Certificado de Notas',   price: 500, icon:'📜', category:'academic', description:'Trámite oficial' },
  { id:9,  name:'Cambio de Carrera',      price:2500, icon:'🔄', category:'academic', description:'Proceso cambio' },
  { id:10, name:'Carné Estudiantil',      price: 300, icon:'🪪', category:'academic', description:'Reposición carné' },
  { id:11, name:'Actividades Culturales', price: 800, icon:'🎭', category:'campus',   description:'Acceso cultural' },
  { id:12, name:'Transporte Campus',      price:1200, icon:'🚌', category:'campus',   description:'Ruta semestral' },
];

@Injectable({ providedIn: 'root' })
export class ServicesCatalogService {
  getAll(): Observable<UniversityService[]> { return of(SERVICES_CATALOG); }
}
