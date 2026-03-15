import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Ações Rápidas</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Button asChild className="w-full justify-start">
          <Link href="/pets/novo">➕ Cadastrar Novo Pet</Link>
        </Button>
        <Button asChild variant="outline" className="w-full justify-start">
          <Link href="/agendamentos">📅 Agendar Consulta</Link>
        </Button>
        <Button asChild variant="outline" className="w-full justify-start">
          <Link href="/alertas">🔔 Ver Alertas</Link>
        </Button>
      </CardContent>
    </Card>
  );
}