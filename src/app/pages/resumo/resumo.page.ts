import { Component, OnInit } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons,
  IonBackButton, IonIcon, IonGrid, IonRow, IonCol
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  checkmarkCircleOutline, timeOutline, alertCircleOutline,
  hourglassOutline, closeCircleOutline, flagOutline
} from 'ionicons/icons';
import { ChamadoService } from '../../services/chamado.service';

@Component({
  selector: 'app-resumo',
  templateUrl: './resumo.page.html',
  styleUrls: ['./resumo.page.scss'],
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent, IonButtons,
    IonBackButton, IonIcon, IonGrid, IonRow, IonCol
  ]
})
export class ResumoPage implements OnInit {

  totalChamados = 0;
  resumoStatus: { status: string; quantidade: number }[] = [];
  resumoPrioridade: { prioridade: string; quantidade: number }[] = [];

  statusIcons: Record<string, string> = {
    'Aberto': 'alert-circle-outline',
    'Em Andamento': 'time-outline',
    'Aguardando': 'hourglass-outline',
    'Resolvido': 'checkmark-circle-outline',
    'Fechado': 'close-circle-outline'
  };

  statusColors: Record<string, string> = {
    'Aberto': '#ffd534',
    'Em Andamento': '#4facfe',
    'Aguardando': '#a18cd1',
    'Resolvido': '#43e97b',
    'Fechado': '#8c8c8c'
  };

  prioridadeColors: Record<string, string> = {
    'Baixa': '#43e97b',
    'Média': '#ffd534',
    'Alta': '#f093fb',
    'Crítica': '#eb445a'
  };

  constructor(private chamadoService: ChamadoService) {
    addIcons({
      checkmarkCircleOutline, timeOutline, alertCircleOutline,
      hourglassOutline, closeCircleOutline, flagOutline
    });
  }

  ngOnInit() {}

  ionViewWillEnter() {
    this.totalChamados = this.chamadoService.getTotalChamados();
    this.resumoStatus = this.chamadoService.getResumoPorStatus();
    this.resumoPrioridade = this.chamadoService.getResumoPorPrioridade();
  }
}
