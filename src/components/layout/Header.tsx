import { Heart } from 'lucide-react';
import Link from 'next/link';

export function Header() {
  return (
    <header className="border-b bg-white">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2">
            <Heart className="w-8 h-8 text-primary fill-primary" />
            <span className="text-xl font-bold text-primary">MeuPet</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/dashboard" className="text-sm font-medium hover:text-primary">
              Dashboard
            </Link>
            <Link href="/pets" className="text-sm font-medium hover:text-primary">
              Meus Pets
            </Link>
            <Link href="/agendamentos" className="text-sm font-medium hover:text-primary">
              Agendamentos
            </Link>
            <Link href="/alertas" className="text-sm font-medium hover:text-primary">
              Alertas
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">João Silva</span>
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-medium">
              J
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}