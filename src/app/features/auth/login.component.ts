import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import { ToastComponent } from '../../shared/toast/toast.component';
import { IconComponent } from '../../shared/icons/icons.component';

type Panel = 'login' | 'forgot' | 'register';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, ToastComponent, IconComponent],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  private auth   = inject(AuthService);
  private router = inject(Router);
  private toast  = inject(ToastService);

  panel    = signal<Panel>('login');
  loading  = signal(false);
  showPass = signal(false);

  email    = 'admin@unad.edu.do';
  password = '123456';
  remember = true;

  forgotEmail = '';
  regName = ''; regEmail = ''; regId = ''; regPass = '';

  togglePass()      { this.showPass.update(v => !v); }
  setPanel(p: Panel){ this.panel.set(p); }

  async doLogin() {
    if (!this.email || !this.password) {
      this.toast.show('Ingresa usuario y contraseña', 'error'); return;
    }
    this.loading.set(true);
    const ok = await this.auth.login(this.email, this.password);
    this.loading.set(false);
    if (ok) { this.router.navigate(['/']); }
    else    { this.toast.show('Credenciales incorrectas', 'error'); }
  }

  sendForgot()   { this.toast.show('Instrucciones enviadas a tu correo'); this.panel.set('login'); }
  sendRegister() { this.toast.show('Solicitud enviada. Espera confirmacion.'); this.panel.set('login'); }
}
