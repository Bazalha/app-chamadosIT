import { Injectable } from '@angular/core';
import { Tecnico } from '../models/tecnico.model';

@Injectable({
  providedIn: 'root'
})
export class TecnicoService {

  private tecnicos: Tecnico[] = [
    {
      id: 1,
      nome: 'Carlos Souza',
      especialidade: 'Hardware e Redes',
      contato: '(11) 99999-1234',
      situacao: 'Ativo'
    },
    {
      id: 2,
      nome: 'Ana Oliveira',
      especialidade: 'Software e Sistemas',
      contato: '(11) 99888-5678',
      situacao: 'Ativo'
    },
    {
      id: 3,
      nome: 'Pedro Mendes',
      especialidade: 'Infraestrutura',
      contato: '(11) 99777-9012',
      situacao: 'Inativo'
    }
  ];

  private nextId = 4;

  constructor() {}

  getTecnicos(): Tecnico[] {
    return this.tecnicos;
  }

  getTecnicosAtivos(): Tecnico[] {
    return this.tecnicos.filter(t => t.situacao === 'Ativo');
  }

  getTecnicoById(id: number): Tecnico | undefined {
    return this.tecnicos.find(t => t.id === id);
  }

  adicionarTecnico(tecnico: Omit<Tecnico, 'id'>): Tecnico {
    const novoTecnico: Tecnico = {
      ...tecnico,
      id: this.nextId++
    };
    this.tecnicos.push(novoTecnico);
    return novoTecnico;
  }

  removerTecnico(id: number): boolean {
    const index = this.tecnicos.findIndex(t => t.id === id);
    if (index !== -1) {
      this.tecnicos.splice(index, 1);
      return true;
    }
    return false;
  }
}
