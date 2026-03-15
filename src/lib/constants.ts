export const SITE_CONFIG = {
  name: "MeuPet",
  description: "Plataforma de gestão de saúde para pets",
  url: "http://localhost:3000",
  ogImage: "https://meupet.com/og.jpg",
  links: {
    github: "https://github.com/juliojar4/Meu-Pet",
  },
};

export const PET_SPECIES = [
  { value: "CACHORRO", label: "Cachorro" },
  { value: "GATO", label: "Gato" },
  { value: "OUTRO", label: "Outro" },
];

export const PET_GENDERS = [
  { value: "MACHO", label: "Macho" },
  { value: "FEMEA", label: "Fêmea" },
];

export const APPOINTMENT_TYPES = [
  { value: "CONSULTA", label: "Consulta" },
  { value: "VACINA", label: "Vacina" },
  { value: "CIRURGIA", label: "Cirurgia" },
  { value: "RETORNO", label: "Retorno" },
  { value: "EMERGENCIA", label: "Emergência" },
];

export const APPOINTMENT_STATUSES = [
  { value: "AGENDADO", label: "Agendado" },
  { value: "CONFIRMADO", label: "Confirmado" },
  { value: "CONCLUIDO", label: "Concluído" },
  { value: "CANCELADO", label: "Cancelado" },
];
