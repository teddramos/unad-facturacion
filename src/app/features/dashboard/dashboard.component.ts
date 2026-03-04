import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ToastService } from '../../core/services/toast.service';
import { IconComponent } from '../../shared/icons/icons.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, IconComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  private toast = inject(ToastService);
  t(msg: string) { this.toast.show(msg); }

  stats = [
    { icon:'dollar-sign', cls:'si-green',  val:'RD$ 284,500', lbl:'Recaudado Hoy',        chg:'+12.4% vs ayer', up:true },
    { icon:'file-text',   cls:'si-amber',  val:'47',          lbl:'Facturas Emitidas',     chg:'+8 vs ayer',     up:true },
    { icon:'users',       cls:'si-blue',   val:'38',          lbl:'Estudiantes Atendidos', chg:'+5 pendientes',  up:true },
    { icon:'trending-up', cls:'si-purple', val:'RD$ 6,054',   lbl:'Promedio por Factura',  chg:'-2.1% semanal',  up:false },
  ];

  transactions = [
    { name:'Maria Garcia Perez',    id:'2023-0142', amount:'RD$ 8,000',  svc:'Matricula + Lab',   time:'09:14 AM', ok:true  },
    { name:'Jose Martinez R.',      id:'2022-0089', amount:'RD$ 5,000',  svc:'Matricula',          time:'09:32 AM', ok:true  },
    { name:'Ana Rodriguez F.',      id:'2024-0211', amount:'RD$ 12,500', svc:'Matricula + Dorm.', time:'10:05 AM', ok:true  },
    { name:'Luis Fernandez C.',     id:'2023-0178', amount:'RD$ 3,200',  svc:'Laboratorio + Bib.', time:'10:48 AM', ok:false },
    { name:'Carmen Nunez V.',       id:'2021-0055', amount:'RD$ 9,800',  svc:'Matricula + Serv.', time:'11:20 AM', ok:true  },
  ];

  services = [
    { name:'Matricula Semestral',    pct:78, color:'var(--unad-green)',  amt:'RD$390,000' },
    { name:'Uso de Laboratorios',    pct:45, color:'#3b82f6',            amt:'RD$135,000' },
    { name:'Residencia Estudiantil', pct:32, color:'#8b5cf6',            amt:'RD$96,000'  },
    { name:'Biblioteca Digital',     pct:28, color:'#f59e0b',            amt:'RD$28,000'  },
    { name:'Actividades Deportivas', pct:18, color:'#ec4899',            amt:'RD$18,000'  },
  ];
}
