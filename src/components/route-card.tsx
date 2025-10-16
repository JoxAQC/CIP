import Link from "next/link";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Route } from "@/lib/data";
import { Mountain, Timer, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface RouteCardProps {
  route: Route;
}

export function RouteCard({ route }: RouteCardProps) {
  const image = PlaceHolderImages.find((img) => img.id === route.imageId);

  const difficultyColors: { [key: string]: string } = {
    Fácil: "bg-green-100 text-green-800 border-green-200",
    Moderada: "bg-yellow-100 text-yellow-800 border-yellow-200",
    Difícil: "bg-red-100 text-red-800 border-red-200",
  };

  return (
    <Link href={`/routes/${route.id}`} className="group block">
      <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="relative h-48 w-full">
            {image && (
              <Image
                src={image.imageUrl}
                alt={image.description}
                data-ai-hint={image.imageHint}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            )}
            <div className="absolute bottom-2 right-2">
                <Badge className={cn("text-xs", difficultyColors[route.difficulty])}>
                    {route.difficulty}
                </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <CardTitle className="font-headline text-xl mb-1">{route.title}</CardTitle>
          <CardDescription className="line-clamp-2 h-10 text-sm">
            {route.description}
          </CardDescription>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
                <Timer className="h-3.5 w-3.5" />
                <span>{route.duration} hrs</span>
            </div>
            <div className="flex items-center gap-1">
                <Mountain className="h-3.5 w-3.5" />
                <span>{route.distance} km</span>
            </div>
            <div className="flex items-center gap-1">
                <TrendingUp className="h-3.5 w-3.5" />
                <span>{route.altitude} m</span>
            </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
