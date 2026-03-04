import { Component, inject, signal, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import { ToastComponent } from '../../shared/toast/toast.component';
import { IconComponent } from '../../shared/icons/icons.component';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, ToastComponent, IconComponent],
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss']
})
export class LayoutComponent {
  protected auth   = inject(AuthService);
  protected router = inject(Router);
  private   toast  = inject(ToastService);

  sidebarOpen    = signal(true);
  userDdOpen     = signal(false);
  profileOpen    = signal(false);
  settingsOpen   = signal(false);
  mobileMenuOpen = signal(false);

  get isMobile()    { return window.innerWidth < 768; }
  get currentPage() { return this.router.url.includes('cobros') ? 'Cobros' : 'Dashboard'; }

  @HostListener('window:resize')
  onResize() { if (window.innerWidth >= 768) this.mobileMenuOpen.set(false); }

  toggleSidebar()   { if (this.isMobile) this.mobileMenuOpen.update(v => !v); else this.sidebarOpen.update(v => !v); }
  toggleUserDd()    { this.userDdOpen.update(v => !v); }
  closeUserDd()     { this.userDdOpen.set(false); }
  openProfile()     { this.profileOpen.set(true);  this.closeUserDd(); }
  closeProfile()    { this.profileOpen.set(false); }
  openSettings()    { this.settingsOpen.set(true); this.closeUserDd(); }
  closeSettings()   { this.settingsOpen.set(false); }
  closeMobileMenu() { this.mobileMenuOpen.set(false); }
  openSettingsNav() { this.settingsOpen.set(true); this.mobileMenuOpen.set(false); }
  logout()          { this.auth.logout(); }
  t(msg: string)    { this.toast.show(msg); }

  settingsList = [
    { icon: 'printer',       title: 'Impresora',         sub: 'Epson TM-T20III (USB001)' },
    { icon: 'dollar-sign',   title: 'Moneda Principal',  sub: 'Peso Dominicano (RD$) · ITBIS 18%' },
    { icon: 'file-text',     title: 'Plantilla Factura', sub: 'Estandar UNAD v2.1' },
    { icon: 'bell',          title: 'Notificaciones',    sub: 'Activas · Correo y escritorio' },
    { icon: 'shield',        title: 'Permisos',          sub: 'Cajero Senior · Asignado por Admin' },
  ];
}
