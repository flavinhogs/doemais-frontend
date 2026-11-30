
export interface Inscricao {
  id?: number;
  nome: string;
  email: string;
  telefone: string;
  campanha: {
    id: number;
  };
}
