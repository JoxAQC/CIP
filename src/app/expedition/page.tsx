import Link from "next/link";
import Image from "next/image";
import { HealthStats } from "@/components/health-stats";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { routes } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight, CheckCircle, UploadCloud } from "lucide-react";

export default function ExpeditionPage() {
  // For demonstration, we assume the user is on the first route.
  const currentRoute = routes[0];
  const mapImage = PlaceHolderImages.find((img) => img.id === "map-placeholder");
  const progress = 45; // Mock progress percentage

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold font-headline text-primary">
          Mi Expedición Actual
        </h1>
        <p className="text-muted-foreground mt-2">Tu aventura en tiempo real.</p>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl font-headline">
                {currentRoute.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {mapImage && (
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg mb-4">
                  <Image
                    src={mapImage.imageUrl}
                    alt={mapImage.description}
                    data-ai-hint={mapImage.imageHint}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/10"></div>
                </div>
              )}
               <div className="space-y-2">
                <p className="font-semibold">Progreso de la Ruta</p>
                <div className="w-full bg-muted rounded-full h-2.5">
                    <div className="bg-primary h-2.5 rounded-full" style={{width: `${progress}%`}}></div>
                </div>
                <p className="text-sm text-right text-muted-foreground">{progress}% completado</p>
               </div>
              <div className="mt-6 flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="flex-1">
                  <Link href={`/routes/${currentRoute.id}/contribute`}>
                    <UploadCloud className="mr-2 h-5 w-5" />
                    Hacer una Contribución
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="flex-1">
                  <Link href={`/routes/${currentRoute.id}`}>
                    Ver Detalles de la Ruta
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl font-headline">Waypoints</CardTitle>
            </CardHeader>
            <CardContent>
                <ul className="space-y-4">
                    {currentRoute.waypoints.map((wp, index) => (
                        <li key={wp.id} className="flex items-start gap-4">
                            <CheckCircle className={`h-6 w-6 mt-1 ${index < 1 ? 'text-primary' : 'text-muted'}`} />
                            <div>
                                <h4 className="font-semibold">{wp.title}</h4>
                                <p className="text-sm text-muted-foreground">{wp.description}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </CardContent>
          </Card>

        </div>
        <div className="lg:col-span-1">
          <HealthStats />
        </div>
      </div>
    </div>
  );
}
