import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <section
      className="relative w-full min-h-screen flex items-center"
      id="hero"
    >
      {/* Imagem de Fundo */}
      <Image
        src="/home_bg.jpg"
        alt="Cão e Gato"
        fill
        className="object-cover"
        priority
      />

      {/* Container de Conteúdo (Lado Esquerdo) */}
      <div className="relative z-10 ml-16 max-w-[560px] flex flex-col items-center">
        {/* Logo */}
        <Image
          src="/Isologo.svg"
          alt="Isologo MeuPet"
          width={480}
          height={360}
          priority
        />

        {/* Título centralizado no container */}
        <h1 className="text-orange-500 font-bold text-lg text-center mt-4">
          O aliado no cuidado com o seu pet
        </h1>

        {/* --- BOTÕES LADO A LADO --- */}
        <div className="flex flex-row gap-4 mt-8 w-full justify-center">
          <Button className="flex-1 bg-orange-500 hover:bg-orange-700 text-white py-6 rounded-md">
            <Link href="/login"> Fazer Login</Link>
          </Button>

          <Button className="flex-1 border-2 border-orange-500 bg-white hover:bg-orange-500 hover:text-white text-orange-500 py-6 rounded-lg">
            <Link href="/cadastro"> Fazer Cadastro</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
