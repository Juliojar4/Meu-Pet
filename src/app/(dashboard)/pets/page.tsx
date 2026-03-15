import { Button } from "@/components/ui/button";
import { PetCard } from "@/components/pets/PetCard";
import { PetFilters } from "@/components/pets/PetFilters";
import { db } from "@/data/db";
import Link from "next/link";

export default function PetsPage() {
  const userId = "user-001";
  const pets = db.pets.filter((p) => p.id_usuario === userId);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold">Meus Pets</h1>
          <p className="text-muted-foreground">
            Gerencie todos os seus companheiros em um só lugar
          </p>
        </div>
        <Button asChild>
          <Link href="/pets/novo">➕ Cadastrar Pet</Link>
        </Button>
      </div>

      {/* Filters */}
      <PetFilters />

      {/* Results */}
      <p className="text-sm text-muted-foreground">
        {pets.length} pets encontrados
      </p>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pets.map((pet) => (
          <PetCard key={pet.id} pet={pet} />
        ))}
      </div>
    </div>
  );
}
