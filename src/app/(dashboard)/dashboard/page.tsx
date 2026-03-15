import { MetricCard } from '@/components/dashboard/MetricCard';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { UpcomingReminders } from '@/components/dashboard/UpcomingReminders';
import { PetCarousel } from '@/components/dashboard/PetCarousel';
import { db } from '@/data/db';

export default function DashboardPage() {
  // Mock: simular usuário logado
  const userId = 'user-001';
  const user = db.users.find(u => u.id === userId);
  const pets = db.pets.filter(p => p.id_usuario === userId);
  const reminders = db.reminders;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Olá, {user?.nome_completo.split(' ')[0]}! 👋</h1>
        <p className="text-muted-foreground">Como estão seus companheiros hoje?</p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          icon="❤️"
          title="Meus Pets"
          value={pets.length}
          subtitle="companheiros registrados"
        />
        <MetricCard
          icon="📅"
          title="Próximas Vacinas"
          value={2}
          subtitle="nos próximos 30 dias"
        />
        <MetricCard
          icon="📷"
          title="Fotos Favoritas"
          value={15}
          subtitle="momentos especiais"
        />
        <MetricCard
          icon="🎂"
          title="Anos Juntos"
          value={4}
          subtitle="de amor e companhia"
        />
      </div>

      {/* Quick Actions + Reminders */}
      <div className="grid md:grid-cols-2 gap-6">
        <QuickActions />
        <UpcomingReminders reminders={reminders} />
      </div>

      {/* Pet Carousel */}
      <PetCarousel pets={pets} />
    </div>
  );
}