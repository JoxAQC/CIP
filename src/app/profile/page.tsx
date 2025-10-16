import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { user, routes } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { VicunaIcon } from "@/components/icons";
import {
  Scroll,
  Leaf,
  Mountain as MountainIcon,
  Anchor,
  Trophy,
  QrCode,
} from "lucide-react";

const iconMap: { [key: string]: React.ElementType } = {
  Mountain: MountainIcon,
  Anchor,
  Scroll,
  Leaf,
  Trophy,
};

export default function ProfilePage() {
  const qrCodeImage = PlaceHolderImages.find(
    (img) => img.id === "qr-code-placeholder"
  );
  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="mb-8 overflow-hidden text-center shadow-lg">
        <CardContent className="p-8 bg-primary/10">
          <Avatar className="mx-auto mb-4 h-28 w-28 border-4 border-background shadow-md">
            <AvatarImage src={user.avatarUrl} alt={user.name} />
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <h1 className="text-3xl font-bold font-headline">{user.name}</h1>
        </CardContent>
      </Card>

      <Card className="mb-8">
        <CardHeader className="flex-row items-center justify-between">
          <div className="flex items-center gap-3">
            <VicunaIcon className="h-10 w-10 text-primary" />
            <div>
              <CardTitle className="text-2xl font-headline">
                Puntos Vicuña
              </CardTitle>
              <CardDescription>Canjéalos por premios locales</CardDescription>
            </div>
          </div>
          <span className="text-4xl font-bold text-primary">
            {user.vicunaPoints.toLocaleString()}
          </span>
        </CardHeader>
        <CardContent>
          <Dialog>
            <DialogTrigger asChild>
              <Button size="lg" className="w-full">
                <QrCode className="mr-2 h-5 w-5" />
                Canjear Puntos
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Tu Código de Canje</DialogTitle>
                <DialogDescription>
                  Muestra este código QR en los locales asociados para obtener
                  descuentos y experiencias.
                </DialogDescription>
              </DialogHeader>
              <div className="flex justify-center p-4">
                {qrCodeImage && (
                  <Image
                    src={qrCodeImage.imageUrl}
                    alt={qrCodeImage.description}
                    data-ai-hint={qrCodeImage.imageHint}
                    width={250}
                    height={250}
                    className="rounded-lg shadow-md"
                  />
                )}
              </div>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-headline">Mis Insignias</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            {user.badges.map((badge) => {
              const Icon = iconMap[badge.icon] || Trophy;
              return (
                <div key={badge.id} className="flex flex-col items-center text-center p-2 rounded-lg bg-background hover:bg-muted/50 transition-colors">
                  <Icon className="h-10 w-10 mb-2 text-amber-500" />
                  <p className="font-semibold text-sm">{badge.name}</p>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-headline">Historial de Rutas</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {user.routeHistory.map((history) => {
                const route = routes.find((r) => r.id === history.routeId);
                return (
                  <li
                    key={history.routeId}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="font-medium">{route?.title}</span>
                    <Badge variant="secondary">{history.completedAt}</Badge>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
