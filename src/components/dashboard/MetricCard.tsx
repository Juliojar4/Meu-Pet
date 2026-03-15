import { Card, CardContent } from '@/components/ui/card';

interface MetricCardProps {
  icon: string;
  title: string;
  value: number;
  subtitle: string;
}

export function MetricCard({ icon, title, value, subtitle }: MetricCardProps) {
  return (
    <Card>
      <CardContent className="p-6 space-y-2">
        <div className="flex items-center gap-2 text-primary">
          <span className="text-2xl">{icon}</span>
          <h3 className="font-semibold">{title}</h3>
        </div>
        <p className="text-3xl font-bold">{value}</p>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </CardContent>
    </Card>
  );
}