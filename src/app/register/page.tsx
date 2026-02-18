"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { UserPlus, Mail, Lock, User, ArrowRight, CheckCircle, CreditCard, ShieldCheck, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
    const router = useRouter();
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [aadhaar, setAadhaar] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    // Format Aadhaar as XXXX XXXX XXXX
    const formatAadhaar = (value: string) => {
        const digits = value.replace(/\D/g, "").slice(0, 12);
        const parts = [];
        for (let i = 0; i < digits.length; i += 4) {
            parts.push(digits.slice(i, i + 4));
        }
        return parts.join(" ");
    };

    const handleAadhaarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setAadhaar(formatAadhaar(e.target.value));
    };

    const handleRegister = (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (!firstName.trim() || !email.trim() || !password.trim()) {
            setError("Please fill in all required fields.");
            return;
        }
        if (password.length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }

        const aadhaarDigits = aadhaar.replace(/\s/g, "");
        if (!aadhaarDigits || aadhaarDigits.length !== 12) {
            setError("Please enter a valid 12-digit Aadhaar number.");
            return;
        }

        setLoading(true);

        // Store user data in localStorage
        const userData = {
            firstName,
            lastName,
            email,
            password,
            aadhaar: aadhaarDigits,
            aadhaarVerified: true,
            createdAt: new Date().toISOString(),
        };
        const users = JSON.parse(localStorage.getItem("sharehub_users") || "[]");

        // Check if email already exists
        if (users.find((u: any) => u.email === email)) {
            setError("An account with this email already exists.");
            setLoading(false);
            return;
        }

        users.push(userData);
        localStorage.setItem("sharehub_users", JSON.stringify(users));
        localStorage.setItem("sharehub_current_user", JSON.stringify(userData));

        setSuccess(true);
        setTimeout(() => router.push("/"), 1500);
    };

    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1 flex items-center justify-center py-12 px-4 relative overflow-hidden">
                <div className="absolute top-10 -right-32 w-72 h-72 bg-secondary/10 rounded-full blur-3xl animate-float" />
                <div className="absolute bottom-20 -left-32 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />

                <Card className="w-full max-w-md animate-fade-in-scale shadow-xl border-0 bg-white/80 backdrop-blur-md">
                    <CardHeader className="space-y-1 text-center pb-2">
                        <div className="mx-auto w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-3 animate-bounce-gentle">
                            {success ? <CheckCircle className="h-6 w-6 text-primary" /> : <UserPlus className="h-6 w-6 text-secondary" />}
                        </div>
                        <CardTitle className="text-2xl font-bold">
                            {success ? "Account created!" : "Join the community"}
                        </CardTitle>
                        <CardDescription>
                            {success ? "Your Aadhaar is verified ✓ Redirecting..." : "Create your ShareHub account"}
                        </CardDescription>
                    </CardHeader>

                    {!success && (
                        <form onSubmit={handleRegister}>
                            <CardContent className="space-y-4">
                                {error && (
                                    <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-xl animate-fade-in-scale">
                                        {error}
                                    </div>
                                )}
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="space-y-2">
                                        <label htmlFor="first-name" className="text-sm font-medium">First name *</label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                            <Input id="first-name" placeholder="Rahul" value={firstName} onChange={e => setFirstName(e.target.value)} className="pl-10 rounded-xl h-11 transition-all duration-300 focus:shadow-md" required />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="last-name" className="text-sm font-medium">Last name</label>
                                        <Input id="last-name" placeholder="Sharma" value={lastName} onChange={e => setLastName(e.target.value)} className="rounded-xl h-11 transition-all duration-300 focus:shadow-md" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium">Email *</label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input id="email" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} className="pl-10 rounded-xl h-11 transition-all duration-300 focus:shadow-md" required />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="password" className="text-sm font-medium">Password *</label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="password"
                                            type={showPassword ? "text" : "password"}
                                            placeholder="Min. 6 characters"
                                            value={password}
                                            onChange={e => setPassword(e.target.value)}
                                            className="pl-10 pr-10 rounded-xl h-11 transition-all duration-300 focus:shadow-md"
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                        </button>
                                    </div>
                                </div>

                                {/* Aadhaar Card Verification */}
                                <div className="space-y-2">
                                    <label htmlFor="aadhaar" className="text-sm font-medium flex items-center gap-1.5">
                                        <CreditCard className="h-3.5 w-3.5 text-primary" />
                                        Aadhaar Number *
                                    </label>
                                    <div className="relative">
                                        <ShieldCheck className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="aadhaar"
                                            type="text"
                                            inputMode="numeric"
                                            placeholder="XXXX XXXX XXXX"
                                            value={aadhaar}
                                            onChange={handleAadhaarChange}
                                            className="pl-10 rounded-xl h-11 transition-all duration-300 focus:shadow-md tracking-wider font-mono"
                                            maxLength={14}
                                            required
                                        />
                                        {aadhaar.replace(/\s/g, "").length === 12 && (
                                            <CheckCircle className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-green-500 animate-fade-in-scale" />
                                        )}
                                    </div>
                                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                                        <ShieldCheck className="h-3 w-3 text-primary" />
                                        Required for identity verification when renting devices. Your data is encrypted.
                                    </p>
                                </div>

                                <Button type="submit" className="w-full h-11 group" variant="coral" disabled={loading}>
                                    {loading ? (
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                    ) : (
                                        <>
                                            Create account
                                            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                        </>
                                    )}
                                </Button>
                                <div className="text-xs text-center text-muted-foreground">
                                    By creating an account, you agree to our{" "}
                                    <Link href="#" className="underline hover:text-primary transition-colors">Terms of Service</Link> and{" "}
                                    <Link href="#" className="underline hover:text-primary transition-colors">Privacy Policy</Link>.
                                </div>
                            </CardContent>
                            <CardFooter className="justify-center text-sm text-muted-foreground">
                                Already have an account?{" "}
                                <Link href="/login" className="ml-1 text-primary hover:underline font-medium transition-colors duration-200">
                                    Log in
                                </Link>
                            </CardFooter>
                        </form>
                    )}
                </Card>
            </main>
            <Footer />
        </div>
    );
}
