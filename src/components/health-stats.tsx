import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Flame, Footprints, Mountain, MoveHorizontal } from "lucide-react";

const stats = [
  {
    name: "Pasos",
    value: "8,234",
    icon: Footprints,
    color: "text-blue-500",
    bgColor: "bg-blue-100",
  },
  {
    name: "Distancia",
    value: "6.7 km",
    icon: MoveHorizontal,
    color: "text-green-500",
    bgColor: "bg-green-100",
  },
  {
    name: "Altitud",
    value: "4,150 m",
    icon: Mountain,
    color: "text-purple-500",
    bgColor: "bg-purple-100",
  },
  {
    name: "Calorías",
    value: "512 kcal",
    icon: Flame,
    color: "text-orange-500",
    bgColor: "bg-orange-100",
  },
];

export function HealthStats() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-headline">Salud y Aventura</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-4">
        {stats.map((stat) => (
          <Card key={stat.name} className="p-4 text-center">
            <div
              className={`mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full ${stat.bgColor} ${stat.color}`}
            >
              <stat.icon className="h-6 w-6" />
            </div>
            <p className="text-xl font-bold">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.name}</p>
          </Card>
        ))}
      </CardContent>
    </Card>
  );
}
