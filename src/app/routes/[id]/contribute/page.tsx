"use client";

import { useState } from "react";
import { notFound, useParams } from "next/navigation";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import {
  detectEnvironmentalAnomalies,
  type DetectEnvironmentalAnomaliesOutput,
} from "@/ai/flows/detect-environmental-anomalies";

import { routes } from "@/lib/data";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Camera, Send, Loader2, PartyPopper, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  photo: z.any().refine((file) => file instanceof FileList && file.length > 0, "Se requiere una foto."),
  notes: z.string().min(10, "Por favor, agrega una nota más detallada."),
});

type FormData = z.infer<typeof formSchema>;

export default function ContributePage() {
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const route = routes.find((r) => r.id === id);

  const [preview, setPreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [aiResult, setAiResult] = useState<DetectEnvironmentalAnomaliesOutput | null>(null);

  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { notes: "" },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      form.setValue("photo", e.target.files);
    }
  };

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    setAiResult(null);
    const file = data.photo[0];

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      try {
        const photoDataUri = reader.result as string;
        const result = await detectEnvironmentalAnomalies({
          photoDataUri,
          routeDescription: route?.description || "",
        });
        setAiResult(result);
        
        toast({
          title: "¡Contribución exitosa!",
          description: "Gracias por ayudarnos a cuidar Puno. Has ganado 50 Puntos Vicuña.",
        });

      } catch (error) {
        console.error("AI analysis failed:", error);
        toast({
          variant: "destructive",
          title: "Error en el análisis",
          description: "No se pudo procesar tu contribución. Inténtalo más tarde.",
        });
      } finally {
        setIsLoading(false);
      }
    };
    reader.onerror = (error) => {
        console.error("File reading failed:", error);
        toast({
          variant: "destructive",
          title: "Error al leer el archivo",
          description: "Hubo un problema al procesar tu foto.",
        });
        setIsLoading(false);
    };
  };

  if (!route) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="max-w-2xl mx-auto">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle className="text-2xl font-headline">
                Diario de Ruta: {route.title}
              </CardTitle>
              <CardDescription>
                Comparte tus observaciones para ayudar a monitorear el
                medio ambiente.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="photo"
                render={() => (
                  <FormItem>
                    <FormLabel>Foto del Lugar</FormLabel>
                    <FormControl>
                      <div className="relative flex justify-center items-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                        {preview ? (
                          <Image
                            src={preview}
                            alt="Vista previa de la foto"
                            fill
                            className="object-contain rounded-lg"
                          />
                        ) : (
                          <div className="text-center text-muted-foreground">
                            <Camera className="mx-auto h-12 w-12" />
                            <p>Haz clic para subir una foto</p>
                          </div>
                        )}
                        <Input
                          type="file"
                          accept="image/*"
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          onChange={handleFileChange}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Notas / Comentarios</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe lo que viste: estado del sendero, presencia de basura, avistamiento de fauna, etc."
                        rows={5}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {aiResult && (
                <Alert variant={aiResult.anomalyDetected ? "destructive" : "default"} className={!aiResult.anomalyDetected ? "bg-green-50 border-green-200" : ""}>
                    {aiResult.anomalyDetected ? <AlertTriangle className="h-4 w-4" /> : <PartyPopper className="h-4 w-4 text-green-600" />}
                    <AlertTitle>{aiResult.anomalyDetected ? "Anomalía Detectada" : "¡Todo en Orden!"}</AlertTitle>
                    <AlertDescription>
                        {aiResult.anomalyDetected ? aiResult.anomalyDescription : "No se detectaron anomalías en la imagen. ¡Gracias por tu reporte!"}
                    </AlertDescription>
                </Alert>
              )}
            </CardContent>
            <CardFooter>
              <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Analizando...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-5 w-5" />
                    Enviar Contribución
                  </>
                )}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
    </div>
  );
}
