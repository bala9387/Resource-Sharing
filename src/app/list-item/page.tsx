"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
    Camera, MapPin, IndianRupee, Tag, FileText, Check,
    ArrowRight, Loader2, CheckCircle, ImagePlus, X,
    Github, Code2, Scale
} from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const categories = [
    "Furniture", "Electronics", "Tools & DIY", "Transport",
    "Photography", "Outdoor", "Kitchen", "Sports",
    "Music", "Gaming", "Software",
];

export default function ListItemPage() {
    const router = useRouter();
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [form, setForm] = useState({
        title: "",
        description: "",
        category: "",
        type: "rent" as "rent" | "buy" | "free",
        price: "",
        location: "",
        condition: "Like New",
        githubUrl: "",
        license: "MIT",
    });

    useEffect(() => {
        const stored = localStorage.getItem("sharehub_current_user");
        if (stored) {
            try { setUser(JSON.parse(stored)); } catch { /* */ }
        }
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) {
            router.push("/login");
            return;
        }

        setLoading(true);

        setTimeout(() => {
            const newItem = {
                id: `item_${Date.now()}`,
                title: form.title,
                description: form.description,
                category: form.category,
                type: form.type,
                price: form.type === "free" ? 0 : Number(form.price),
                location: form.location,
                condition: form.condition,
                ...(form.category === "Software" ? { githubUrl: form.githubUrl, license: form.license } : {}),
                image: form.category === "Software"
                    ? "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600&h=400"
                    : "https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&q=80&w=600&h=400",
                owner: {
                    name: `${user.firstName} ${user.lastName || ""}`.trim(),
                    email: user.email,
                },
                createdAt: new Date().toISOString(),
            };

            const items = JSON.parse(localStorage.getItem("sharehub_items") || "[]");
            items.push(newItem);
            localStorage.setItem("sharehub_items", JSON.stringify(items));

            setSuccess(true);
        }, 1000);
    };

    if (!user) {
        return (
            <div className="flex min-h-screen flex-col">
                <Navbar />
                <main className="flex-1 flex items-center justify-center py-20 px-4">
                    <Card className="max-w-md w-full shadow-xl border-0 rounded-2xl animate-fade-in-scale">
                        <CardContent className="p-8 text-center space-y-4">
                            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                                <Camera className="h-8 w-8 text-primary" />
                            </div>
                            <h2 className="text-2xl font-bold">Login Required</h2>
                            <p className="text-muted-foreground">You need to be logged in to list an item.</p>
                            <div className="flex gap-3 justify-center">
                                <Button asChild variant="hygglo">
                                    <a href="/login">Log in</a>
                                </Button>
                                <Button asChild variant="outline">
                                    <a href="/register">Create Account</a>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </main>
                <Footer />
            </div>
        );
    }

    if (success) {
        return (
            <div className="flex min-h-screen flex-col">
                <Navbar />
                <main className="flex-1 flex items-center justify-center py-20 px-4">
                    <div className="text-center space-y-6 animate-fade-in-scale">
                        <div className="relative w-24 h-24 mx-auto">
                            <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping" style={{ animationDuration: '2s' }} />
                            <div className="relative w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center">
                                <CheckCircle className="h-14 w-14 text-primary" />
                            </div>
                        </div>
                        <h2 className="text-3xl font-bold">Item Listed!</h2>
                        <p className="text-muted-foreground max-w-sm mx-auto">
                            Your item &quot;{form.title}&quot; has been listed successfully. Others can now find and rent/buy it.
                        </p>
                        <div className="flex gap-3 justify-center">
                            <Button asChild variant="hygglo">
                                <a href="/">Go Home</a>
                            </Button>
                            <Button variant="outline" onClick={() => { setSuccess(false); setForm({ title: "", description: "", category: "", type: "rent", price: "", location: "", condition: "Like New", githubUrl: "", license: "MIT" }); }}>
                                List Another
                            </Button>
                        </div>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1 page-transition">
                {/* Header */}
                <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-10 px-4">
                    <div className="container max-w-3xl mx-auto animate-fade-in-up">
                        <h1 className="text-2xl md:text-3xl font-bold mb-2">List an Item</h1>
                        <p className="text-white/60">Share your things with the community and earn money.</p>
                    </div>
                </section>

                <section className="container max-w-3xl mx-auto px-4 py-10">
                    <Card className="shadow-xl border-0 rounded-2xl animate-fade-in-up">
                        <CardContent className="p-6">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Title */}
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold">Item Title *</label>
                                    <div className="relative">
                                        <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            placeholder="e.g. Canon DSLR Camera with Lens"
                                            value={form.title}
                                            onChange={e => setForm({ ...form, title: e.target.value })}
                                            className="pl-10 rounded-xl h-11"
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Description */}
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold">Description *</label>
                                    <div className="relative">
                                        <FileText className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <textarea
                                            placeholder="Describe your item, its condition, and any important details..."
                                            value={form.description}
                                            onChange={e => setForm({ ...form, description: e.target.value })}
                                            className="w-full p-3 pl-10 rounded-xl border border-border focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm min-h-[100px] resize-none"
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Category */}
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold">Category *</label>
                                    <div className="flex flex-wrap gap-2">
                                        {categories.map(cat => (
                                            <button
                                                key={cat}
                                                type="button"
                                                onClick={() => setForm({ ...form, category: cat })}
                                                className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all duration-300 ${form.category === cat
                                                    ? 'bg-primary text-white border-primary'
                                                    : 'border-border hover:border-primary/30 text-foreground/70'
                                                    }`}
                                            >
                                                {cat}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Listing Type */}
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold">Listing Type *</label>
                                    <div className="grid grid-cols-3 gap-3">
                                        {[
                                            { key: 'rent', label: 'For Rent', desc: 'Per day pricing' },
                                            { key: 'buy', label: 'For Sale', desc: 'One-time purchase' },
                                            { key: 'free', label: 'Free', desc: 'Give it away' },
                                        ].map(({ key, label, desc }) => (
                                            <button
                                                key={key}
                                                type="button"
                                                onClick={() => setForm({ ...form, type: key as any })}
                                                className={`p-3 rounded-xl border-2 text-left transition-all duration-300 ${form.type === key
                                                    ? 'border-primary bg-primary/5'
                                                    : 'border-border hover:border-primary/30'
                                                    }`}
                                            >
                                                <span className="text-sm font-medium block">{label}</span>
                                                <span className="text-xs text-muted-foreground">{desc}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Price */}
                                {form.type !== 'free' && (
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold">
                                            Price * {form.type === 'rent' ? '(per day)' : ''}
                                        </label>
                                        <div className="relative">
                                            <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                type="number"
                                                placeholder={form.type === 'rent' ? "e.g. 500" : "e.g. 15000"}
                                                value={form.price}
                                                onChange={e => setForm({ ...form, price: e.target.value })}
                                                className="pl-10 rounded-xl h-11"
                                                required
                                                min="1"
                                            />
                                        </div>
                                    </div>
                                )}

                                {/* Software-specific fields */}
                                {form.category === "Software" && (
                                    <>
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold flex items-center gap-1.5">
                                                <Github className="h-4 w-4" /> GitHub / Download URL
                                            </label>
                                            <div className="relative">
                                                <Code2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                                <Input
                                                    placeholder="e.g. https://github.com/user/repo"
                                                    value={form.githubUrl}
                                                    onChange={e => setForm({ ...form, githubUrl: e.target.value })}
                                                    className="pl-10 rounded-xl h-11"
                                                />
                                            </div>
                                            <p className="text-xs text-muted-foreground">Paste a GitHub repo link, download page URL, or any source link</p>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold flex items-center gap-1.5">
                                                <Scale className="h-4 w-4" /> License Type
                                            </label>
                                            <div className="flex gap-2 flex-wrap">
                                                {["MIT", "GPL", "Apache 2.0", "Proprietary", "Free to Use", "Other"].map(lic => (
                                                    <button
                                                        key={lic}
                                                        type="button"
                                                        onClick={() => setForm({ ...form, license: lic })}
                                                        className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all duration-300 ${form.license === lic
                                                            ? 'bg-emerald-600 text-white border-emerald-600'
                                                            : 'border-border hover:border-emerald-300 text-foreground/70'
                                                            }`}
                                                    >
                                                        {lic}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </>
                                )}

                                {/* Location */}
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold">{form.category === "Software" ? "Developer / Company" : "Location"} *</label>
                                    <div className="relative">
                                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            placeholder={form.category === "Software" ? "e.g. Your Name or Company" : "e.g. Koramangala, Bangalore"}
                                            value={form.location}
                                            onChange={e => setForm({ ...form, location: e.target.value })}
                                            className="pl-10 rounded-xl h-11"
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Condition */}
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold">{form.category === "Software" ? "Status" : "Condition"}</label>
                                    <div className="flex gap-2 flex-wrap">
                                        {(form.category === "Software"
                                            ? ["Stable", "Beta", "Alpha", "Archived"]
                                            : ["Brand New", "Like New", "Good", "Fair"]
                                        ).map(c => (
                                            <button
                                                key={c}
                                                type="button"
                                                onClick={() => setForm({ ...form, condition: c })}
                                                className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all duration-300 ${form.condition === c
                                                    ? 'bg-primary text-white border-primary'
                                                    : 'border-border hover:border-primary/30 text-foreground/70'
                                                    }`}
                                            >
                                                {c}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Photo upload */}
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold">{form.category === "Software" ? "Screenshots" : "Photos"}</label>
                                    <label className="border-2 border-dashed rounded-xl p-8 text-center text-muted-foreground hover:border-primary/30 transition-colors cursor-pointer block">
                                        <input type="file" accept="image/*" multiple className="hidden" />
                                        <ImagePlus className="h-10 w-10 mx-auto mb-2 opacity-50" />
                                        <p className="text-sm font-medium">Click to upload {form.category === "Software" ? "screenshots" : "photos"}</p>
                                        <p className="text-xs">PNG, JPG up to 5MB each</p>
                                    </label>
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full h-12 text-base"
                                    variant="hygglo"
                                    disabled={loading || !form.title || !form.category || !form.location || (form.type !== 'free' && !form.price)}
                                >
                                    {loading ? (
                                        <Loader2 className="h-5 w-5 animate-spin" />
                                    ) : (
                                        <>
                                            List Item
                                            <ArrowRight className="ml-2 h-4 w-4" />
                                        </>
                                    )}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </section>
            </main>
            <Footer />
        </div>
    );
}
