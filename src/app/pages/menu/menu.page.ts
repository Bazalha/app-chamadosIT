  import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonContent, IonButton, IonIcon, IonGrid, IonRow, IonCol
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  addCircleOutline, listOutline, personAddOutline,
  statsChartOutline, informationCircleOutline, logOutOutline,
  buildOutline
} from 'ionicons/icons';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
  imports: [
    IonContent, IonButton, IonIcon, IonGrid, IonRow, IonCol
  ]
})
export class MenuPage {

  userName = '';

  menuItems = [
    { titulo: 'Novo Chamado', icone: 'add-circle-outline', rota: '/cadastro-chamado', cor: '#667eea' },
    { titulo: 'Lista de Chamados', icone: 'list-outline', rota: '/lista-chamados', cor: '#43e97b' },
    { titulo: 'Cadastro de Técnico', icone: 'person-add-outline', rota: '/cadastro-tecnico', cor: '#f093fb' },
    { titulo: 'Lista de Técnicos', icone: 'build-outline', rota: '/lista-tecnicos', cor: '#4facfe' },
    { titulo: 'Resumo', icone: 'stats-chart-outline', rota: '/resumo', cor: '#fa709a' },
    { titulo: 'Sobre', icone: 'information-circle-outline', rota: '/sobre', cor: '#a18cd1' }
  ];

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    addIcons({
      addCircleOutline, listOutline, personAddOutline,
      statsChartOutline, informationCircleOutline, logOutOutline,
      buildOutline
    });
    this.userName = this.authService.getCurrentUser();
  }

  navigateTo(rota: string) {
    this.router.navigate([rota]);
  }

  sair() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
