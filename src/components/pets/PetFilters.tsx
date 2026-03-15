import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function PetFilters() {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex gap-4">
          <div className="flex-1">
            <Label htmlFor="search">Buscar por nome</Label>
            <Input id="search" placeholder="Digite o nome do pet..." />
          </div>
          <div>
            <Label htmlFor="species">Espécie</Label>
            <select id="species" className="w-full p-2 border rounded">
              <option value="">Todas</option>
              <option value="CACHORRO">Cachorro</option>
              <option value="GATO">Gato</option>
              <option value="OUTRO">Outro</option>
            </select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
