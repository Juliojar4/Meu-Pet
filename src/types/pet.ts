export type Especie = string;
export type Sexo = string;

export interface Pet {
  id: string;
  id_usuario: string;
  nome: string;
  especie: Especie;
  raca?: string;
  sexo: Sexo;
  data_nascimento: string;
  peso?: number;
  cor?: string;
  url_foto?: string | null;
  sobre?: string;
  data_cadastro: string;
}

export interface PetWithAge extends Pet {
  idade: number;
}