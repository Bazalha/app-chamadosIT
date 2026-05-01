import { Injectable } from '@angular/core';
import { Chamado, Observacao } from '../models/chamado.model';

@Injectable({
  providedIn: 'root'
})
export class ChamadoService {

  private chamados: Chamado[] = [
    {
      id: 1,
      solicitante: 'Maria Silva',
      setor: 'Financeiro',
      titulo: 'Computador não liga',
      descricao: 'O computador da estação 03 do setor financeiro não está ligando desde ontem.',
      prioridade: 'Alta',
      data: '2026-04-28',
      tecnicoResponsavel: 'Carlos Souza',
      status: 'Aberto',
      observacoes: []
    },
    {
      id: 2,
      solicitante: 'João Pereira',
      setor: 'RH',
      titulo: 'Impressora com defeito',
      descricao: 'A impressora HP do setor de RH está puxando várias folhas ao mesmo tempo.',
      prioridade: 'Média',
      data: '2026-04-27',
      tecnicoResponsavel: 'Ana Oliveira',
      status: 'Em Andamento',
      observacoes: [
        {
          data: '2026-04-28',
          statusAnterior: 'Aberto',
          statusNovo: 'Em Andamento',
          texto: 'Técnica Ana iniciou a verificação do equipamento.'
        }
      ]
    },
    {
      id: 3,
      solicitante: 'Fernanda Costa',
      setor: 'TI',
      titulo: 'Atualização de software',
      descricao: 'Necessário atualizar o sistema ERP para a versão 5.2.',
      prioridade: 'Baixa',
      data: '2026-04-25',
      tecnicoResponsavel: 'Carlos Souza',
      status: 'Resolvido',
      observacoes: [
        {
          data: '2026-04-26',
          statusAnterior: 'Aberto',
          statusNovo: 'Em Andamento',
          texto: 'Início do processo de atualização.'
        },
        {
          data: '2026-04-27',
          statusAnterior: 'Em Andamento',
          statusNovo: 'Resolvido',
          texto: 'Sistema atualizado com sucesso para versão 5.2.'
        }
      ]
    },
    {
      id: 4,
      solicitante: 'Roberto Lima',
      setor: 'Comercial',
      titulo: 'Acesso à rede instável',
      descricao: 'A rede Wi-Fi do setor comercial cai frequentemente durante o dia.',
      prioridade: 'Crítica',
      data: '2026-04-29',
      tecnicoResponsavel: 'Ana Oliveira',
      status: 'Aguardando',
      observacoes: [
        {
          data: '2026-04-29',
          statusAnterior: 'Aberto',
          statusNovo: 'Aguardando',
          texto: 'Aguardando peça de reposição do roteador.'
        }
      ]
    },
    {
      id: 5,
      solicitante: 'Luciana Santos',
      setor: 'Diretoria',
      titulo: 'Configurar novo notebook',
      descricao: 'Configurar e instalar softwares necessários no novo notebook do diretor.',
      prioridade: 'Média',
      data: '2026-04-30',
      tecnicoResponsavel: 'Carlos Souza',
      status: 'Aberto',
      observacoes: []
    }
  ];

  private nextId = 6;

  constructor() {}

  getChamados(): Chamado[] {
    return this.chamados;
  }

  getChamadoById(id: number): Chamado | undefined {
    return this.chamados.find(c => c.id === id);
  }

  adicionarChamado(chamado: Omit<Chamado, 'id' | 'observacoes'>): Chamado {
    const novoChamado: Chamado = {
      ...chamado,
      id: this.nextId++,
      observacoes: []
    };
    this.chamados.push(novoChamado);
    return novoChamado;
  }

  atualizarStatus(id: number, novoStatus: Chamado['status'], observacao: string): boolean {
    const chamado = this.getChamadoById(id);
    if (chamado) {
      const obs: Observacao = {
        data: new Date().toISOString().split('T')[0],
        statusAnterior: chamado.status,
        statusNovo: novoStatus,
        texto: observacao
      };
      chamado.observacoes.push(obs);
      chamado.status = novoStatus;
      return true;
    }
    return false;
  }

  getResumoPorStatus(): { status: string; quantidade: number }[] {
    const statusList: Chamado['status'][] = ['Aberto', 'Em Andamento', 'Aguardando', 'Resolvido', 'Fechado'];
    return statusList.map(status => ({
      status,
      quantidade: this.chamados.filter(c => c.status === status).length
    }));
  }

  getResumoPorPrioridade(): { prioridade: string; quantidade: number }[] {
    const prioridadeList: Chamado['prioridade'][] = ['Baixa', 'Média', 'Alta', 'Crítica'];
    return prioridadeList.map(prioridade => ({
      prioridade,
      quantidade: this.chamados.filter(c => c.prioridade === prioridade).length
    }));
  }

  getTotalChamados(): number {
    return this.chamados.length;
  }
}
