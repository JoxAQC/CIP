import React from "react";
import { MainNav } from "@/components/main-nav";
import { Logo } from "./logo";
import { Button } from "./ui/button";
import { Bell, Wifi, WifiOff } from "lucide-react";

export function MainLayout({ children }: { children: React.ReactNode }) {
  const isOnline = typeof navigator !== 'undefined' ? navigator.onLine : true;

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Logo />
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              {isOnline ? (
                <Wifi className="h-4 w-4 text-green-500" />
              ) : (
                <WifiOff className="h-4 w-4 text-red-500" />
              )}
              <span className="hidden md:inline">{isOnline ? "Online" : "Offline"}</span>
            </div>
            <Button variant="ghost" size="icon">
              <Bell className="h-5 w-5" />
              <span className="sr-only">Notifications</span>
            </Button>
          </div>
        </div>
      </header>
      <main className="flex-1 pb-24">{children}</main>
      <MainNav />
    </div>
  );
}
