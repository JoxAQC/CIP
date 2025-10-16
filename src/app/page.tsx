"use client";

import React, { useState } from "react";
import { RouteCard } from "@/components/route-card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { routes as allRoutes, type Route } from "@/lib/data";
import { Search } from "lucide-react";

export default function DiscoverPage() {
  const [difficulty, setDifficulty] = useState("all");
  const [duration, setDuration] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredRoutes = allRoutes.filter((route) => {
    return (
      (difficulty === "all" || route.difficulty === difficulty) &&
      (duration === "all" ||
        (duration === "short" && route.duration <= 4) ||
        (duration === "medium" && route.duration > 4 && route.duration <= 8) ||
        (duration === "long" && route.duration > 8)) &&
      route.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold font-headline text-primary">
          Descubre Eco-Rutas
        </h1>
        <p className="text-muted-foreground mt-2">
          Explora los tesoros naturales y culturales de Puno de manera
          sostenible.
        </p>
      </header>

      <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Buscar ruta..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={difficulty} onValueChange={setDifficulty}>
          <SelectTrigger>
            <SelectValue placeholder="Dificultad" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toda Dificultad</SelectItem>
            <SelectItem value="Fácil">Fácil</SelectItem>
            <SelectItem value="Moderada">Moderada</SelectItem>
            <SelectItem value="Difícil">Difícil</SelectItem>
          </SelectContent>
        </Select>
        <Select value={duration} onValueChange={setDuration}>
          <SelectTrigger>
            <SelectValue placeholder="Duración" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toda Duración</SelectItem>
            <SelectItem value="short">Corta (hasta 4h)</SelectItem>
            <SelectItem value="medium">Media (4-8h)</SelectItem>
            <SelectItem value="long">Larga (más de 8h)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredRoutes.map((route) => (
          <RouteCard key={route.id} route={route} />
        ))}
        {filteredRoutes.length === 0 && (
          <p className="col-span-full text-center text-muted-foreground">
            No se encontraron rutas con los filtros seleccionados.
          </p>
        )}
      </div>
    </div>
  );
}
