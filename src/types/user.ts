export interface User {
  id: string;
  nome_completo: string;
  email: string;
  telefone?: string;
  email_verificado: boolean;
  data_cadastro: string;
}

export interface Session {
  user: User;
  token: string;
  expira_em: string;
}