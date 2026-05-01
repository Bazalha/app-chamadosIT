import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonItem, IonInput,
  IonButton, IonIcon, IonText
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { logInOutline, lockClosedOutline, personOutline } from 'ionicons/icons';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [
    FormsModule, IonContent, IonItem, IonInput,
    IonButton, IonIcon, IonText
  ]
})
export class LoginPage {

  usuario = '';
  senha = '';
  erroMsg = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    addIcons({ logInOutline, lockClosedOutline, personOutline });
  }

  onLogin() {
    if (this.authService.login(this.usuario, this.senha)) {
      this.erroMsg = '';
      this.router.navigate(['/menu']);
    } else {
      this.erroMsg = 'Preencha os campos de usuário e senha para acessar o sistema.';
    }
  }
}
