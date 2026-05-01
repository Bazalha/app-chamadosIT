export interface Chamado {
  id: number;
  solicitante: string;
  setor: string;
  titulo: string;
  descricao: string;
  prioridade: 'Baixa' | 'Média' | 'Alta' | 'Crítica';
  data: string;
  tecnicoResponsavel: string;
  status: 'Aberto' | 'Em Andamento' | 'Aguardando' | 'Resolvido' | 'Fechado';
  observacoes: Observacao[];
}

export interface Observacao {
  data: string;
  statusAnterior: string;
  statusNovo: string;
  texto: string;
}
