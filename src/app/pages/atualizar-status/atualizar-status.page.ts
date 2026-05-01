import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons,
  IonBackButton, IonItem, IonSelect, IonSelectOption,
  IonTextarea, IonButton, IonIcon, IonText, IonBadge
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { saveOutline } from 'ionicons/icons';
import { ChamadoService } from '../../services/chamado.service';
import { Chamado } from '../../models/chamado.model';

@Component({
  selector: 'app-atualizar-status',
  templateUrl: './atualizar-status.page.html',
  styleUrls: ['./atualizar-status.page.scss'],
  imports: [
    FormsModule, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons,
    IonBackButton, IonItem, IonSelect, IonSelectOption,
    IonTextarea, IonButton, IonIcon, IonText, IonBadge
  ]
})
export class AtualizarStatusPage implements OnInit {

  chamado: Chamado | undefined;
  novoStatus = '';
  observacao = '';
  mensagem = '';
  mensagemTipo: 'success' | 'danger' = 'success';

  statusList = ['Aberto', 'Em Andamento', 'Aguardando', 'Resolvido', 'Fechado'];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private chamadoService: ChamadoService
  ) {
    addIcons({ saveOutline });
  }

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.chamado = this.chamadoService.getChamadoById(id);
    if (this.chamado) {
      this.novoStatus = this.chamado.status;
    }
  }

  salvar() {
    if (!this.novoStatus || !this.observacao.trim()) {
      this.mensagem = 'Selecione um novo status e informe uma observação!';
      this.mensagemTipo = 'danger';
      return;
    }

    if (this.chamado) {
      this.chamadoService.atualizarStatus(
        this.chamado.id,
        this.novoStatus as Chamado['status'],
        this.observacao
      );
      this.mensagem = 'Status atualizado com sucesso!';
      this.mensagemTipo = 'success';

      setTimeout(() => {
        this.router.navigate(['/detalhe-chamado', this.chamado!.id]);
      }, 1500);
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
}
