import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PetCard } from "@/components/pets/PetCard";
import type { Pet } from "@/types";

interface PetCarouselProps {
  pets: Pet[];
}

export function PetCarousel({ pets }: PetCarouselProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Meus Companheiros</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {pets.map((pet) => (
            <PetCard key={pet.id} pet={pet} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
