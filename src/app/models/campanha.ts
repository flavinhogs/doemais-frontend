export interface Campanha {
  id: number;
  nome: string;
  descricao: string;
  local: string;
  data: string;
  horario: string;
  vagas: number;
}

export type NovaCampanha = Omit<Campanha, 'id'>;