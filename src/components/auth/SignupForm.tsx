"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export function SignupForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center space-y-4">
        <div className="flex justify-center">
          <Heart className="w-12 h-12 text-primary fill-primary" />
        </div>
        <div>
          <CardTitle className="text-2xl">Junte-se a nós!</CardTitle>
          <CardDescription>
            Crie sua conta e comece a cuidar dos seus pets
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="nome">👤 Nome Completo</Label>
          <Input id="nome" type="text" placeholder="Seu nome completo" />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">📧 Email</Label>
          <Input id="email" type="email" placeholder="seu@email.com" />
        </div>

        <div className="space-y-2">
          <Label htmlFor="telefone">📱 Telefone (opcional)</Label>
          <Input id="telefone" type="tel" placeholder="(11) 99999-9999" />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">🔒 Senha</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Sua senha"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              👁️
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="confirmPassword">🔒 Confirmar Senha</Label>
          <div className="relative">
            <Input
              id="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirme sua senha"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              👁️
            </button>
          </div>
        </div>

        <Button className="w-full" size="lg">
          Criar Conta
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          Já tem uma conta?{" "}
          <Link href="/login" className="text-primary hover:underline">
            Faça login
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
