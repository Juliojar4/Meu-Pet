import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Reminder } from "@/types";

interface UpcomingRemindersProps {
  reminders: Reminder[];
}

export function UpcomingReminders({ reminders }: UpcomingRemindersProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Lembretes Próximos</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {reminders.map((reminder) => (
          <div
            key={reminder.id}
            className="flex items-center justify-between p-3 border rounded-lg"
          >
            <div>
              <p className="font-medium">{reminder.titulo}</p>
              <p className="text-sm text-muted-foreground">
                {reminder.descricao}
              </p>
            </div>
            <Badge
              variant={
                reminder.dias_restantes <= 3 ? "destructive" : "secondary"
              }
            >
              {reminder.dias_restantes} dias
            </Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
