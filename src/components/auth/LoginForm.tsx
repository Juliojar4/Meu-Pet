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
import Link from "next/link";
import { useState } from "react";
import Image from "next/image";

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    // 1. Tornamos a section o container principal com altura total e flexbox
    <section className="relative w-full min-h-screen flex items-center justify-center p-4">
      {/* 2. A imagem com 'fill' preenche o container 'relative' mais próximo */}
      <Image
        src="/login_bg.jpg"
        alt="Cão e Gato"
        fill
        className="object-cover " // Faz o branco da imagem ficar transparente
        priority
      />

      {/* 3. O Card precisa de 'relative' e um 'z-index' para garantir que fique acima da imagem */}
      <Card className="relative z-10 w-full max-w-md border-2 border-orange-200 bg-white/95 backdrop-blur-sm shadow-2xl">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <Image
              src="/Isotipo.svg"
              alt="Isotipo Meu Pet"
              width={64}
              height={64}
            />
          </div>
          <div>
            <CardTitle className="text-2xl text-slate-800">
              Bem-vindo de volta!
            </CardTitle>
            <CardDescription>
              Entre na sua conta para cuidar dos seus pets
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-orange-500 font-bold">
              Email
            </Label>
            <Input id="email" type="email" placeholder="seu@email.com" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-orange-500 font-bold">
              Senha
            </Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Sua senha"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-orange-500"
              >
                {showPassword ? "👁️‍🗨️" : "👁️"}
              </button>
            </div>
          </div>

          <div className="text-right">
            <Link
              href="/esqueci-senha"
              className="text-sm text-orange-500 hover:underline"
            >
              Esqueci minha senha
            </Link>
          </div>

          <div className="flex justify-center w-full">
            <Button
              className="w-[240px] border-2 border-orange-500 bg-white hover:bg-orange-500 hover:text-white text-orange-500 py-6 rounded-lg font-bold transition-colors"
              size="lg"
            >
              Entrar
            </Button>
          </div>

          <p className="text-center text-sm text-muted-foreground">
            Não tem uma conta?{" "}
            <Link
              href="/cadastro"
              className="text-orange-500 hover:underline font-bold"
            >
              Cadastre-se aqui
            </Link>
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
