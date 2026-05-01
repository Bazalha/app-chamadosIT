import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons,
  IonBackButton, IonItem, IonInput, IonSelect,
  IonSelectOption, IonButton, IonIcon, IonText
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { saveOutline } from 'ionicons/icons';
import { TecnicoService } from '../../services/tecnico.service';

@Component({
  selector: 'app-cadastro-tecnico',
  templateUrl: './cadastro-tecnico.page.html',
  styleUrls: ['./cadastro-tecnico.page.scss'],
  imports: [
    FormsModule, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons,
    IonBackButton, IonItem, IonInput, IonSelect,
    IonSelectOption, IonButton, IonIcon, IonText
  ]
})
export class CadastroTecnicoPage {

  nome = '';
  especialidade = '';
  contato = '';
  situacao = 'Ativo';

  mensagem = '';
  mensagemTipo: 'success' | 'danger' = 'success';

  constructor(
    private tecnicoService: TecnicoService,
    private router: Router
  ) {
    addIcons({ saveOutline });
  }

  salvar() {
    if (!this.nome.trim() || !this.especialidade.trim() || !this.contato.trim()) {
      this.mensagem = 'Preencha todos os campos obrigatórios!';
      this.mensagemTipo = 'danger';
      return;
    }

    this.tecnicoService.adicionarTecnico({
      nome: this.nome,
      especialidade: this.especialidade,
      contato: this.contato,
      situacao: this.situacao as any
    });

    this.mensagem = 'Técnico cadastrado com sucesso!';
    this.mensagemTipo = 'success';
    this.limparFormulario();

    setTimeout(() => {
      this.router.navigate(['/lista-tecnicos']);
    }, 1500);
  }

  limparFormulario() {
    this.nome = '';
    this.especialidade = '';
    this.contato = '';
    this.situacao = 'Ativo';
  }
}
