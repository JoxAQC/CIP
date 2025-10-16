import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { routes } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Mountain,
  Timer,
  TrendingUp,
  MapPin,
  Download,
  UploadCloud,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export default function RouteDetailPage({ params }: { params: { id: string } }) {
  const route = routes.find((r) => r.id === params.id);

  if (!route) {
    notFound();
  }

  const image = PlaceHolderImages.find((img) => img.id === route.imageId);
  const mapImage = PlaceHolderImages.find((img) => img.id === "map-placeholder");
  const difficultyColors: { [key: string]: string } = {
    Fácil: "bg-green-100 text-green-800 border-green-200",
    Moderada: "bg-yellow-100 text-yellow-800 border-yellow-200",
    Difícil: "bg-red-100 text-red-800 border-red-200",
  };

  return (
    <div>
      <div className="relative h-64 md:h-96 w-full">
        {image && (
          <Image
            src={image.imageUrl}
            alt={image.description}
            data-ai-hint={image.imageHint}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute bottom-0 left-0 p-4 md:p-8 container">
          <Badge className={cn("text-base mb-2", difficultyColors[route.difficulty])}>
            {route.difficulty}
          </Badge>
          <h1 className="text-3xl md:text-5xl font-bold font-headline text-foreground">
            {route.title}
          </h1>
        </div>
      </div>
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Descripción de la Ruta</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{route.longDescription}</p>
                <div className="mt-6 flex flex-col sm:flex-row gap-4">
                  <Button size="lg" asChild className="flex-1">
                    <Link href="/expedition">
                        <Mountain className="mr-2 h-5 w-5"/>
                        Iniciar Expedición
                    </Link>
                  </Button>
                  <Button size="lg" variant="secondary" className="flex-1">
                    <Download className="mr-2 h-5 w-5" />
                    Descargar para Offline
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="mt-8">
                <CardHeader>
                    <CardTitle>Waypoints de la Ruta</CardTitle>
                    <CardDescription>Puntos clave que encontrarás en tu aventura.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-6">
                        {route.waypoints.map((wp, index) => (
                            <li key={wp.id} className="flex items-start gap-4">
                                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                                    {index + 1}
                                </div>
                                <div>
                                    <h4 className="font-semibold">{wp.title}</h4>
                                    <p className="text-sm text-muted-foreground">{wp.description}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                     <Button size="lg" variant="outline" asChild className="w-full mt-6">
                        <Link href={`/routes/${route.id}/contribute`}>
                            <UploadCloud className="mr-2 h-5 w-5"/>
                            Contribuir Datos
                        </Link>
                    </Button>
                </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-1 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Estadísticas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between"><span className="flex items-center gap-2 text-muted-foreground"><Timer className="h-5 w-5"/>Duración</span> <span className="font-bold">{route.duration} horas</span></div>
                <Separator/>
                <div className="flex items-center justify-between"><span className="flex items-center gap-2 text-muted-foreground"><Mountain className="h-5 w-5"/>Distancia</span> <span className="font-bold">{route.distance} km</span></div>
                <Separator/>
                <div className="flex items-center justify-between"><span className="flex items-center gap-2 text-muted-foreground"><TrendingUp className="h-5 w-5"/>Altitud Max.</span> <span className="font-bold">{route.altitude} m</span></div>
              </CardContent>
            </Card>

            <Card>
                <CardHeader><CardTitle>Mapa de la Ruta</CardTitle></CardHeader>
                <CardContent>
                     {mapImage && (
                        <div className="relative aspect-square w-full overflow-hidden rounded-lg">
                        <Image
                            src={mapImage.imageUrl}
                            alt={mapImage.description}
                            data-ai-hint={mapImage.imageHint}
                            fill
                            className="object-cover"
                        />
                        </div>
                    )}
                </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
