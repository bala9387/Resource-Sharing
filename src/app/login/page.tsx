"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Heart, Mail, Lock, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (!email.trim() || !password.trim()) {
            setError("Please enter your email and password.");
            return;
        }

        setLoading(true);

        // Small delay to ensure localStorage is ready
        setTimeout(() => {
            try {
                const raw = localStorage.getItem("sharehub_users");
                const users = raw ? JSON.parse(raw) : [];
                const user = users.find((u: any) => u.email.toLowerCase().trim() === email.toLowerCase().trim() && u.password === password);

                if (!user) {
                    setError("Invalid email or password. Try registering first.");
                    setLoading(false);
                    return;
                }

                localStorage.setItem("sharehub_current_user", JSON.stringify(user));
                setSuccess(true);
                setTimeout(() => {
                    window.location.href = "/";
                }, 800);
            } catch {
                setError("Something went wrong. Please try again.");
                setLoading(false);
            }
        }, 300);
    };

    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1 flex items-center justify-center py-12 px-4 relative overflow-hidden">
                <div className="absolute top-20 -left-32 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float" />
                <div className="absolute bottom-10 -right-32 w-80 h-80 bg-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />

                <Card className="w-full max-w-md animate-fade-in-scale shadow-xl border-0 bg-white/80 backdrop-blur-md">
                    <CardHeader className="space-y-1 text-center pb-2">
                        <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3 animate-bounce-gentle">
                            <Heart className="h-6 w-6 text-primary" />
                        </div>
                        <CardTitle className="text-2xl font-bold">Welcome back</CardTitle>
                        <CardDescription>Log in to your ShareHub account</CardDescription>
                    </CardHeader>
                    <form onSubmit={handleLogin}>
                        <CardContent className="space-y-4">
                            {error && (
                                <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-xl animate-fade-in-scale">
                                    {error}
                                </div>
                            )}
                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-medium">Email</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input id="email" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} className="pl-10 rounded-xl h-11 transition-all duration-300 focus:shadow-md" required />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <label htmlFor="password" className="text-sm font-medium">Password</label>
                                    <Link href="#" className="text-sm text-primary hover:underline transition-colors duration-200">
                                        Forgot password?
                                    </Link>
                                </div>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} className="pl-10 rounded-xl h-11 transition-all duration-300 focus:shadow-md" required />
                                </div>
                            </div>
                            <Button type="submit" className="w-full h-11 group" variant="hygglo" disabled={loading}>
                                {loading ? (
                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                ) : (
                                    <>
                                        {success ? 'Logged in! Redirecting...' : 'Log in'}
                                        {!success && <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />}
                                    </>
                                )}
                            </Button>
                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <span className="w-full border-t" />
                                </div>
                                <div className="relative flex justify-center text-xs uppercase">
                                    <span className="bg-white/80 backdrop-blur px-2 text-muted-foreground">
                                        Or continue with
                                    </span>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <Button type="button" variant="outline" className="hover:border-primary/50">
                                    Google
                                </Button>
                                <Button type="button" variant="outline" className="hover:border-primary/50">
                                    Phone OTP
                                </Button>
                            </div>
                        </CardContent>
                        <CardFooter className="flex flex-col space-y-2 text-center text-sm text-muted-foreground">
                            <div>
                                Don&apos;t have an account?{" "}
                                <Link href="/register" className="text-primary hover:underline font-medium transition-colors duration-200">
                                    Sign up
                                </Link>
                            </div>
                        </CardFooter>
                    </form>
                </Card>
            </main>
            <Footer />
        </div>
    );
}
