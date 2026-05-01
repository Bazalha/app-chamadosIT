import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private loggedIn = false;
  private currentUser = '';

  constructor() {}

  login(usuario: string, senha: string): boolean {
    if (usuario && usuario.trim() !== '' && senha && senha.trim() !== '') {
      this.loggedIn = true;
      this.currentUser = usuario;
      return true;
    }
    return false;
  }

  logout(): void {
    this.loggedIn = false;
    this.currentUser = '';
  }

  isLoggedIn(): boolean {
    return this.loggedIn;
  }

  getCurrentUser(): string {
    return this.currentUser;
  }
}
