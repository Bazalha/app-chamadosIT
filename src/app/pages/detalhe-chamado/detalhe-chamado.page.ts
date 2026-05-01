import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons,
  IonBackButton, IonButton, IonIcon, IonBadge, IonChip
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { createOutline, timeOutline } from 'ionicons/icons';
import { ChamadoService } from '../../services/chamado.service';
import { Chamado } from '../../models/chamado.model';

@Component({
  selector: 'app-detalhe-chamado',
  templateUrl: './detalhe-chamado.page.html',
  styleUrls: ['./detalhe-chamado.page.scss'],
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent, IonButtons,
    IonBackButton, IonButton, IonIcon, IonBadge, IonChip
  ]
})
export class DetalheChamadoPage implements OnInit {

  chamado: Chamado | undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private chamadoService: ChamadoService
  ) {
    addIcons({ createOutline, timeOutline });
  }

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.chamado = this.chamadoService.getChamadoById(id);
  }

  ionViewWillEnter() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.chamado = this.chamadoService.getChamadoById(id);
  }

  atualizarStatus() {
    if (this.chamado) {
      this.router.navigate(['/atualizar-status', this.chamado.id]);
    }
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
