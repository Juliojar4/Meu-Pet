import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Camera } from "lucide-react";
import Image from "next/image";
import type { Pet } from "@/types/pet";

interface PetCardProps {
  pet: Pet;
}

export function PetCard({ pet }: PetCardProps) {
  const calcularIdade = (dataNascimento: string) => {
    const hoje = new Date();
    const nascimento = new Date(dataNascimento);
    const diffTime = Math.abs(hoje.getTime() - nascimento.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const anos = Math.floor(diffDays / 365);
    return anos;
  };

  const idade = calcularIdade(pet.data_nascimento);

  const getEspecieBadgeColor = (especie: string) => {
    switch (especie) {
      case "CACHORRO":
        return "bg-red-500";
      case "GATO":
        return "bg-yellow-500";
      default:
        return "bg-gray-500";
    }
  };

  const especieBadgeColor = getEspecieBadgeColor(pet.especie);

  return (
    <Card>
      <CardContent className="p-4 space-y-3">
        <div className="flex justify-between items-start">
          <Badge className={especieBadgeColor}>
            {pet.especie === "CACHORRO" ? "🐕 cão" : "😺 gato"}
          </Badge>
        </div>

        <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
          {pet.url_foto ? (
            <Image
              fill
              src={pet.url_foto}
              alt={pet.nome}
              className="object-cover rounded-lg"
            />
          ) : (
            <Camera className="w-12 h-12 text-gray-400" />
          )}
        </div>

        <div>
          <h3 className="font-semibold text-lg">{pet.nome}</h3>
          <p className="text-sm text-muted-foreground">
            {pet.raca || "Sem raça definida"}
          </p>
        </div>

        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span>
            🎂 {idade} {idade === 1 ? "ano" : "anos"}
          </span>
          <span>{pet.sexo === "MACHO" ? "macho" : "fêmea"}</span>
        </div>

        {pet.peso && (
          <p className="text-sm text-muted-foreground">Peso: {pet.peso}kg</p>
        )}

        {pet.cor && (
          <p className="text-sm text-muted-foreground">Cor: {pet.cor}</p>
        )}
      </CardContent>
    </Card>
  );
}
