import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../models/user.model';

const MOCK_USER: User = {
  id: '1', name: 'Carlos Aquino',
  email: 'carlos.aquino@unad.edu.do',
  role: 'cajero', extension: 'Ext. 234',
  cedula: '001-1234567-8', phone: '809-555-0192'
};

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _user = signal<User | null>(null);
  readonly currentUser = this._user.asReadonly();

  constructor(private router: Router) {}

  async login(email: string, password: string): Promise<boolean> {
    await new Promise(r => setTimeout(r, 1400));
    if (email && password) { this._user.set(MOCK_USER); return true; }
    return false;
  }

  logout(): void {
    this._user.set(null);
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean { return this._user() !== null; }
}
