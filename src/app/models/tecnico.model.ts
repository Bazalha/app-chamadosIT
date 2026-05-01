export interface Tecnico {
  id: number;
  nome: string;
  especialidade: string;
  contato: string;
  situacao: 'Ativo' | 'Inativo';
}
