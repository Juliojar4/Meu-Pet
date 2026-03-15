import { PetForm } from "@/components/pets/PetForm";

export default function NovoPetPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Cadastrar Novo Pet</h1>
        <p className="text-muted-foreground">
          Adicione um novo companheiro à sua família
        </p>
      </div>

      <PetForm />
    </div>
  );
}
