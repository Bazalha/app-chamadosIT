import { Component, OnInit } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons,
  IonBackButton, IonIcon, IonBadge, IonButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { trashOutline, alertCircleOutline, callOutline } from 'ionicons/icons';
import { TecnicoService } from '../../services/tecnico.service';
import { Tecnico } from '../../models/tecnico.model';

@Component({
  selector: 'app-lista-tecnicos',
  templateUrl: './lista-tecnicos.page.html',
  styleUrls: ['./lista-tecnicos.page.scss'],
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent, IonButtons,
    IonBackButton, IonIcon, IonBadge, IonButton
  ]
})
export class ListaTecnicosPage implements OnInit {

  tecnicos: Tecnico[] = [];

  constructor(private tecnicoService: TecnicoService) {
    addIcons({ trashOutline, alertCircleOutline, callOutline });
  }

  ngOnInit() {}

  ionViewWillEnter() {
    this.tecnicos = this.tecnicoService.getTecnicos();
  }

  excluir(id: number) {
    this.tecnicoService.removerTecnico(id);
    this.tecnicos = this.tecnicoService.getTecnicos();
  }
}
