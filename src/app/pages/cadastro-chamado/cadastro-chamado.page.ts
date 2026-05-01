import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons,
  IonBackButton, IonItem, IonInput, IonSelect,
  IonSelectOption, IonTextarea, IonButton, IonIcon, IonText
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { saveOutline, arrowBackOutline } from 'ionicons/icons';
import { ChamadoService } from '../../services/chamado.service';
import { TecnicoService } from '../../services/tecnico.service';
import { Tecnico } from '../../models/tecnico.model';

@Component({
  selector: 'app-cadastro-chamado',
  templateUrl: './cadastro-chamado.page.html',
  styleUrls: ['./cadastro-chamado.page.scss'],
  imports: [
    FormsModule, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons,
    IonBackButton, IonItem, IonInput, IonSelect,
    IonSelectOption, IonTextarea, IonButton, IonIcon, IonText
  ]
})
export class CadastroChamadoPage implements OnInit {

  solicitante = '';
  setor = '';
  titulo = '';
  descricao = '';
  prioridade = '';
  data = '';
  tecnicoResponsavel = '';
  status = 'Aberto';

  tecnicos: Tecnico[] = [];
  mensagem = '';
  mensagemTipo: 'success' | 'danger' = 'success';

  prioridades = ['Baixa', 'Média', 'Alta', 'Crítica'];
  statusList = ['Aberto', 'Em Andamento', 'Aguardando', 'Resolvido', 'Fechado'];

  constructor(
    private chamadoService: ChamadoService,
    private tecnicoService: TecnicoService,
    private router: Router
  ) {
    addIcons({ saveOutline, arrowBackOutline });
  }

  ngOnInit() {
    this.tecnicos = this.tecnicoService.getTecnicosAtivos();
    this.data = new Date().toISOString().split('T')[0];
  }

  salvar() {
    if (!this.solicitante || !this.setor || !this.titulo || !this.descricao ||
        !this.prioridade || !this.data || !this.tecnicoResponsavel) {
      this.mensagem = 'Preencha todos os campos obrigatórios!';
      this.mensagemTipo = 'danger';
      return;
    }

    this.chamadoService.adicionarChamado({
      solicitante: this.solicitante,
      setor: this.setor,
      titulo: this.titulo,
      descricao: this.descricao,
      prioridade: this.prioridade as any,
      data: this.data,
      tecnicoResponsavel: this.tecnicoResponsavel,
      status: this.status as any
    });

    this.mensagem = 'Chamado cadastrado com sucesso!';
    this.mensagemTipo = 'success';
    this.limparFormulario();

    setTimeout(() => {
      this.router.navigate(['/lista-chamados']);
    }, 1500);
  }

  limparFormulario() {
    this.solicitante = '';
    this.setor = '';
    this.titulo = '';
    this.descricao = '';
    this.prioridade = '';
    this.tecnicoResponsavel = '';
    this.status = 'Aberto';
    this.data = new Date().toISOString().split('T')[0];
  }
}
