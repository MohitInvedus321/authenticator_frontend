"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  User,
  Mail,
  Phone,
  Lock,
  MapPin,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { register } from "@/lib/services/userServices";
import { toastifyError, toastifySuccess } from "@/utils/toast";
import { browserPath } from "@/const/browserPath";

export default function SignupPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    username: "",
    email: "",
    phone_number: "",
    password: "",
    address: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: any) => {
    try {
      e.preventDefault();
      const result: any = await register(form);
      if (result?.code == 200) {
        toastifySuccess(result?.message);
        router.push(browserPath.dashboard);
      }
    } catch (error: any) {
      toastifyError(error?.message);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Create your account
          </h1>
          <p className="text-zinc-400 mt-2 text-sm sm:text-base">
            Fill in your details to get started
          </p>
        </div>

        <Card className="bg-zinc-950 border-zinc-800 text-white shadow-2xl">
          <CardHeader>
            <CardTitle className="text-2xl text-white">Sign Up</CardTitle>
            <CardDescription className="text-zinc-400">
              Enter your information below to create your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="username" className="text-zinc-200">
                    Username
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                    <Input
                      id="username"
                      name="username"
                      value={form.username}
                      onChange={handleChange}
                      placeholder="johndoe"
                      required
                      className="bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-600 pl-10 focus-visible:ring-zinc-500"
                    />
                  </div>
                </div>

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
                  <Label htmlFor="phone_number" className="text-zinc-200">
                    Phone Number
                  </Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                    <Input
                      id="phone_number"
                      name="phone_number"
                      type="tel"
                      value={form.phone_number}
                      onChange={handleChange}
                      placeholder="+1 234 567 890"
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

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="address" className="text-zinc-200">
                    Address
                  </Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                    <Input
                      id="address"
                      name="address"
                      value={form.address}
                      onChange={handleChange}
                      placeholder="123 Main St, City, Country"
                      required
                      className="bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-600 pl-10 focus-visible:ring-zinc-500"
                    />
                  </div>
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
                    Creating account...
                  </>
                ) : (
                  <>
                    Create account
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </Button>

              <p className="text-center text-sm text-zinc-400">
                Already have an account?{" "}
                <p
                  onClick={() => router.push(browserPath.login)}
                  className="font-semibold text-white underline-offset-4 hover:underline"
                >
                  Sign in
                </p>
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
