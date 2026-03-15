export type TipoAtendimento =
  | "CONSULTA"
  | "VACINA"
  | "CIRURGIA"
  | "RETORNO"
  | "EMERGENCIA";
export type StatusAgendamento =
  | "AGENDADO"
  | "CONFIRMADO"
  | "CONCLUIDO"
  | "CANCELADO";

export interface Appointment {
  id: string;
  id_pet: string;
  tipo_atendimento: TipoAtendimento;
  data_hora: string;
  veterinario?: string;
  clinica?: string;
  status: StatusAgendamento;
}

export interface Reminder {
  id: string;
  id_pet: string;
  tipo: string;
  titulo: string;
  descricao: string;
  data: string;
  dias_restantes: number;
}
