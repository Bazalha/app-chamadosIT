import { Component } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons,
  IonBackButton, IonIcon, IonChip
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  codeSlashOutline, schoolOutline, rocketOutline,
  logoAngular, logoIonic, heartOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-sobre',
  templateUrl: './sobre.page.html',
  styleUrls: ['./sobre.page.scss'],
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent, IonButtons,
    IonBackButton, IonIcon, IonChip
  ]
})
export class SobrePage {

  tecnologias = [
    { nome: 'Angular', icone: 'logo-angular' },
    { nome: 'Ionic Framework', icone: 'logo-ionic' },
    { nome: 'TypeScript', icone: 'code-slash-outline' },
    { nome: 'Capacitor', icone: 'rocket-outline' }
  ];

  constructor() {
    addIcons({
      codeSlashOutline, schoolOutline, rocketOutline,
      logoAngular, logoIonic, heartOutline
    });
  }
}
