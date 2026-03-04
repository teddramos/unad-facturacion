import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Student } from '../models/student.model';

export const MOCK_STUDENTS: Student[] = [
  { id:'2023-0142', name:'María García Pérez',      cedula:'001-2345678-9', carrera:'Ingeniería de Sistemas',      semestre:'6to',  email:'m.garcia@estudiante.unad.edu.do',    tel:'849-222-3344', estado:'Activo', balance:'RD$ 0.00' },
  { id:'2022-0089', name:'José Martínez Ramírez',   cedula:'002-3456789-1', carrera:'Administración de Empresas',  semestre:'8vo',  email:'j.martinez@estudiante.unad.edu.do',  tel:'809-333-4455', estado:'Activo', balance:'RD$ 2,500.00' },
  { id:'2024-0211', name:'Ana Rodríguez Fernández', cedula:'003-4567890-2', carrera:'Enfermería',                  semestre:'2do',  email:'a.rodriguez@estudiante.unad.edu.do', tel:'829-444-5566', estado:'Activo', balance:'RD$ 0.00' },
  { id:'2023-0178', name:'Luis Fernández Castro',   cedula:'001-5678901-3', carrera:'Teología',                    semestre:'5to',  email:'l.fernandez@estudiante.unad.edu.do', tel:'809-555-6677', estado:'Activo', balance:'RD$ 1,200.00' },
  { id:'2021-0055', name:'Carmen Núñez Vargas',     cedula:'002-6789012-4', carrera:'Psicología',                  semestre:'10mo', email:'c.nunez@estudiante.unad.edu.do',     tel:'849-666-7788', estado:'Activo', balance:'RD$ 0.00' },
  { id:'2024-0099', name:'Roberto Peña Marte',      cedula:'003-7890123-5', carrera:'Educación Básica',            semestre:'1ro',  email:'r.pena@estudiante.unad.edu.do',      tel:'829-777-8899', estado:'Nuevo',  balance:'RD$ 0.00' },
];

@Injectable({ providedIn: 'root' })
export class StudentService {
  search(query: string): Observable<Student[]> {
    const q = query.toLowerCase();
    return of(MOCK_STUDENTS.filter(s =>
      s.name.toLowerCase().includes(q) || s.id.includes(q) || s.cedula.includes(q)
    )).pipe(delay(200));
  }
}
