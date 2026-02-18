"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, Search, Plus, Recycle, Wallet, X } from "lucide-react";
import { useState, useEffect } from "react";

export function Navbar() {
    const [user, setUser] = useState<any>(null);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const stored = localStorage.getItem("sharehub_current_user");
        if (stored) {
            try { setUser(JSON.parse(stored)); } catch { /* ignore */ }
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("sharehub_current_user");
        setUser(null);
        window.location.href = "/";
    };

    return (
        <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 shadow-sm animate-fade-in-down">
            <div className="container flex h-16 items-center px-4 md:px-6">
                {/* Logo */}
                <Link href="/" className="mr-6 flex items-center space-x-2 group">
                    <div className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-teal-500 flex items-center justify-center shadow-sm group-hover:shadow-md transition-all duration-300 group-hover:scale-105">
                            <Recycle className="h-5 w-5 text-white" />
                        </div>
                        <span className="text-xl font-bold text-foreground tracking-tight">
                            Share<span className="text-primary">Hub</span>
                        </span>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center space-x-1 text-sm font-medium">
                    <Link href="/search" className="px-3 py-2 rounded-lg transition-all duration-200 hover:bg-accent text-foreground/70 hover:text-primary">
                        Browse
                    </Link>
                    <Link href="/protection" className="px-3 py-2 rounded-lg transition-all duration-200 hover:bg-accent text-foreground/70 hover:text-primary">
                        How it works
                    </Link>
                    <Link href="/search?category=Electronics" className="px-3 py-2 rounded-lg transition-all duration-200 hover:bg-accent text-foreground/70 hover:text-primary">
                        Categories
                    </Link>
                </div>

                {/* Right Side */}
                <div className="flex flex-1 items-center justify-end space-x-3">
                    <Button variant="ghost" size="icon" className="md:hidden hover:bg-accent" asChild>
                        <Link href="/search">
                            <Search className="h-5 w-5" />
                            <span className="sr-only">Search</span>
                        </Link>
                    </Button>

                    <div className="hidden md:flex items-center space-x-2">
                        {user ? (
                            <>
                                <Button variant="ghost" className="text-sm font-medium hover:bg-accent gap-1.5" asChild>
                                    <Link href="/wallet">
                                        <Wallet className="h-4 w-4" />
                                        Wallet
                                    </Link>
                                </Button>
                                <Button variant="ghost" className="text-sm font-medium hover:bg-accent gap-1.5" asChild>
                                    <Link href="/claims">
                                        Claims
                                    </Link>
                                </Button>
                                <Button variant="coral" className="font-semibold gap-1.5 group" asChild>
                                    <Link href="/list-item">
                                        <Plus className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" />
                                        Add Listing
                                    </Link>
                                </Button>
                                <Link href="/profile" className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-accent/50 hover:bg-accent transition-colors cursor-pointer">
                                    <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                                        {user.firstName?.[0]?.toUpperCase() || "U"}
                                    </div>
                                    <span className="text-sm font-medium">{user.firstName}</span>
                                </Link>
                                <Button variant="ghost" size="sm" className="text-xs text-muted-foreground hover:text-destructive" onClick={handleLogout}>
                                    Logout
                                </Button>
                            </>
                        ) : (
                            <>
                                <Button variant="ghost" className="text-sm font-medium hover:bg-accent" asChild>
                                    <Link href="/login">Log in</Link>
                                </Button>
                                <Button variant="coral" className="font-semibold gap-1.5 group" asChild>
                                    <Link href="/register">
                                        <Plus className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" />
                                        Sign up
                                    </Link>
                                </Button>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Toggle */}
                    <Button variant="ghost" size="icon" className="md:hidden hover:bg-accent" onClick={() => setMobileOpen(!mobileOpen)}>
                        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        <span className="sr-only">Toggle menu</span>
                    </Button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div className="md:hidden border-t bg-white/95 backdrop-blur animate-fade-in-up">
                    <div className="container px-4 py-4 space-y-2">
                        <Link href="/search" className="block px-3 py-2.5 rounded-lg hover:bg-accent text-sm font-medium" onClick={() => setMobileOpen(false)}>Browse</Link>
                        <Link href="/protection" className="block px-3 py-2.5 rounded-lg hover:bg-accent text-sm font-medium" onClick={() => setMobileOpen(false)}>How it works</Link>
                        <Link href="/search?category=Electronics" className="block px-3 py-2.5 rounded-lg hover:bg-accent text-sm font-medium" onClick={() => setMobileOpen(false)}>Categories</Link>
                        {user ? (
                            <>
                                <Link href="/wallet" className="block px-3 py-2.5 rounded-lg hover:bg-accent text-sm font-medium" onClick={() => setMobileOpen(false)}>Wallet</Link>
                                <Link href="/claims" className="block px-3 py-2.5 rounded-lg hover:bg-accent text-sm font-medium" onClick={() => setMobileOpen(false)}>Claims</Link>
                                <button className="block w-full text-left px-3 py-2.5 rounded-lg hover:bg-accent text-sm font-medium text-destructive" onClick={handleLogout}>Logout</button>
                            </>
                        ) : (
                            <>
                                <Link href="/login" className="block px-3 py-2.5 rounded-lg hover:bg-accent text-sm font-medium" onClick={() => setMobileOpen(false)}>Log in</Link>
                                <Link href="/register" className="block px-3 py-2.5 rounded-lg hover:bg-primary text-white text-sm font-medium text-center" onClick={() => setMobileOpen(false)}>Create Account</Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}
