"use client";
import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Mail, Lock, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "./components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import { browserPath } from "./const/browserPath";
import { toastifyError, toastifySuccess } from "./utils/toast";
import { login } from "./lib/services/userServices";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: any) => {
    try {
      e.preventDefault();
      const result: any = await login(form);
      if (result?.code === 200) {
        router.push(browserPath.dashboard);
        toastifySuccess(result?.message);
      }
    } catch (error: any) {
      toastifyError(error?.message);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Welcome back
          </h1>
          <p className="text-zinc-400 mt-2 text-sm sm:text-base">
            Sign in to continue to your account
          </p>
        </div>

        <Card className="bg-zinc-950 border-zinc-800 text-white shadow-2xl">
          <CardHeader>
            <CardTitle className="text-2xl text-white">Log In</CardTitle>
            <CardDescription className="text-zinc-400">
              Enter your email and password below
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-zinc-200">
                  Email
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                    className="bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-600 pl-10 focus-visible:ring-zinc-500"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-zinc-200">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required
                    className="bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-600 pl-10 focus-visible:ring-zinc-500"
                  />
                </div>
              </div>

              {error && (
                <div className="rounded-md border border-red-900/50 bg-red-950/40 px-4 py-3 text-sm text-red-300">
                  {error}
                </div>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-white text-black hover:bg-zinc-200 h-11 text-base font-semibold group"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign in
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </Button>

              <p className="text-center text-sm text-zinc-400">
                Don&apos;t have an account?{" "}
                <span
                  onClick={() => router.push(browserPath.signup)}
                  className="font-semibold text-white underline-offset-4 hover:underline"
                >
                  Sign up
                </span>
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
