import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons,
  IonBackButton, IonBadge,
  IonIcon, IonChip
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { chevronForwardOutline, alertCircleOutline } from 'ionicons/icons';
import { ChamadoService } from '../../services/chamado.service';
import { Chamado } from '../../models/chamado.model';

@Component({
  selector: 'app-lista-chamados',
  templateUrl: './lista-chamados.page.html',
  styleUrls: ['./lista-chamados.page.scss'],
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent, IonButtons,
    IonBackButton, IonBadge,
    IonIcon, IonChip
  ]
})
export class ListaChamadosPage implements OnInit {

  chamados: Chamado[] = [];

  constructor(
    private chamadoService: ChamadoService,
    private router: Router
  ) {
    addIcons({ chevronForwardOutline, alertCircleOutline });
  }

  ngOnInit() {}

  ionViewWillEnter() {
    this.chamados = this.chamadoService.getChamados();
  }

  verDetalhes(id: number) {
    this.router.navigate(['/detalhe-chamado', id]);
  }

  getStatusColor(status: string): string {
    const cores: Record<string, string> = {
      'Aberto': 'warning',
      'Em Andamento': 'primary',
      'Aguardando': 'secondary',
      'Resolvido': 'success',
      'Fechado': 'medium'
    };
    return cores[status] || 'medium';
  }

  getPrioridadeColor(prioridade: string): string {
    const cores: Record<string, string> = {
      'Baixa': 'success',
      'Média': 'warning',
      'Alta': 'tertiary',
      'Crítica': 'danger'
    };
    return cores[prioridade] || 'medium';
  }
}
