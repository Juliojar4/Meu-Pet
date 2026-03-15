"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function PetForm() {
  return (
    <Card className="max-w-2xl">
      <CardHeader>
        <CardTitle>Informações do Pet</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="nome">Nome *</Label>
            <Input id="nome" placeholder="Nome do pet" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="especie">Espécie *</Label>
            <select id="especie" className="w-full p-2 border rounded">
              <option value="">Selecione</option>
              <option value="CACHORRO">Cachorro</option>
              <option value="GATO">Gato</option>
              <option value="OUTRO">Outro</option>
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="raca">Raça</Label>
            <Input id="raca" placeholder="Raça do pet" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="sexo">Sexo *</Label>
            <select id="sexo" className="w-full p-2 border rounded">
              <option value="">Selecione</option>
              <option value="MACHO">Macho</option>
              <option value="FEMEA">Fêmea</option>
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="data_nascimento">Data de Nascimento *</Label>
            <Input id="data_nascimento" type="date" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="peso">Peso (kg)</Label>
            <Input id="peso" type="number" step="0.1" placeholder="0.0" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="cor">Cor</Label>
            <Input id="cor" placeholder="Cor do pet" />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="sobre">Sobre o Pet</Label>
          <textarea
            id="sobre"
            className="w-full p-2 border rounded resize-none"
            rows={3}
            placeholder="Conte um pouco sobre seu pet..."
          />
        </div>

        <div className="flex gap-4">
          <Button type="submit">Salvar Pet</Button>
          <Button type="button" variant="outline">
            Cancelar
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
