"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
    User, Mail, Calendar, MapPin, Package, Shield,
    Wallet, Edit, ShoppingBag, Clock, CheckCircle,
    Star, ArrowRight, Plus, CreditCard, Save, X
} from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function ProfilePage() {
    const [user, setUser] = useState<any>(null);
    const [activeTab, setActiveTab] = useState<'orders' | 'listings' | 'reviews'>('orders');
    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState({ firstName: '', lastName: '', email: '' });
    const [editSaved, setEditSaved] = useState(false);

    useEffect(() => {
        const stored = localStorage.getItem("sharehub_current_user");
        if (stored) {
            try { setUser(JSON.parse(stored)); } catch { /* */ }
        }
    }, []);

    const startEditing = () => {
        setEditForm({ firstName: user.firstName || '', lastName: user.lastName || '', email: user.email || '' });
        setIsEditing(true);
        setEditSaved(false);
    };

    const saveProfile = () => {
        const updatedUser = { ...user, ...editForm };
        setUser(updatedUser);
        localStorage.setItem("sharehub_current_user", JSON.stringify(updatedUser));
        // Also update in users list
        const users = JSON.parse(localStorage.getItem("sharehub_users") || "[]");
        const idx = users.findIndex((u: any) => u.email === user.email);
        if (idx >= 0) { users[idx] = updatedUser; localStorage.setItem("sharehub_users", JSON.stringify(users)); }
        setIsEditing(false);
        setEditSaved(true);
        setTimeout(() => setEditSaved(false), 2000);
    };

    // Mock orders data
    const orders = [
        {
            id: "ORD-001",
            item: "Kärcher Pressure Washer",
            type: "rent",
            status: "active",
            date: "2026-02-15",
            price: 1500,
            days: 3,
            owner: "Priya S.",
        },
        {
            id: "ORD-002",
            item: "Sony A7III Camera Kit",
            type: "buy",
            status: "completed",
            date: "2026-02-10",
            price: 85000,
            days: 0,
            owner: "Rahul K.",
        },
        {
            id: "ORD-003",
            item: "Moving Boxes (10x)",
            type: "free",
            status: "completed",
            date: "2026-02-05",
            price: 0,
            days: 0,
            owner: "Sneha M.",
        },
    ];

    // Mock listings
    const myListings = JSON.parse(localStorage.getItem("sharehub_items") || "[]");

    if (!user) {
        return (
            <div className="flex min-h-screen flex-col">
                <Navbar />
                <main className="flex-1 flex items-center justify-center py-20 px-4">
                    <Card className="max-w-md w-full shadow-xl border-0 rounded-2xl animate-fade-in-scale">
                        <CardContent className="p-8 text-center space-y-4">
                            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                                <User className="h-8 w-8 text-primary" />
                            </div>
                            <h2 className="text-2xl font-bold">Login Required</h2>
                            <p className="text-muted-foreground">Log in to view your profile.</p>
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

    const statusConfig: Record<string, { label: string; class: string; icon: any }> = {
        active: { label: "Active", class: "bg-primary/10 text-primary", icon: Clock },
        completed: { label: "Completed", class: "bg-green-100 text-green-700", icon: CheckCircle },
        cancelled: { label: "Cancelled", class: "bg-red-100 text-red-700", icon: Package },
    };

    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1 page-transition">
                {/* Profile Header */}
                <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-12 px-4">
                    <div className="container max-w-4xl mx-auto animate-fade-in-up">
                        <div className="flex items-center gap-5">
                            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-teal-500 flex items-center justify-center text-3xl font-bold text-white shadow-lg">
                                {user.firstName?.[0]?.toUpperCase() || "U"}
                            </div>
                            <div className="flex-1">
                                <h1 className="text-2xl font-bold">{user.firstName} {user.lastName || ""}</h1>
                                <div className="flex items-center gap-4 text-white/60 text-sm mt-1">
                                    <span className="flex items-center gap-1">
                                        <Mail className="h-3.5 w-3.5" /> {user.email}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Calendar className="h-3.5 w-3.5" /> Joined {new Date(user.createdAt || Date.now()).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2 mt-3">
                                    <span className="flex items-center gap-1 text-xs bg-white/10 px-2.5 py-1 rounded-full">
                                        <Shield className="h-3 w-3 text-primary" /> Verified
                                    </span>
                                    <span className="flex items-center gap-1 text-xs bg-white/10 px-2.5 py-1 rounded-full">
                                        <Star className="h-3 w-3 text-amber-400" /> 4.9 Rating
                                    </span>
                                    {user.aadhaarVerified && (
                                        <span className="flex items-center gap-1 text-xs bg-green-500/20 px-2.5 py-1 rounded-full text-green-300">
                                            <CreditCard className="h-3 w-3" /> Aadhaar Verified
                                        </span>
                                    )}
                                </div>
                            </div>
                            <div className="hidden md:flex gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="border-white/20 text-white hover:bg-white/10 gap-1.5"
                                    onClick={startEditing}
                                >
                                    <Edit className="h-3.5 w-3.5" /> Edit Profile
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Edit Profile Form */}
                {isEditing && (
                    <section className="container max-w-4xl mx-auto px-4 -mt-3 mb-4 animate-fade-in-up">
                        <Card className="border-0 shadow-xl rounded-2xl">
                            <CardContent className="p-6 space-y-4">
                                <div className="flex items-center justify-between">
                                    <h3 className="font-semibold flex items-center gap-2"><Edit className="h-4 w-4 text-primary" /> Edit Profile</h3>
                                    <button onClick={() => setIsEditing(false)} className="text-muted-foreground hover:text-foreground"><X className="h-5 w-5" /></button>
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="space-y-1">
                                        <label className="text-xs font-medium text-muted-foreground">First Name</label>
                                        <Input value={editForm.firstName} onChange={e => setEditForm({ ...editForm, firstName: e.target.value })} className="rounded-xl h-10" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-medium text-muted-foreground">Last Name</label>
                                        <Input value={editForm.lastName} onChange={e => setEditForm({ ...editForm, lastName: e.target.value })} className="rounded-xl h-10" />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-medium text-muted-foreground">Email</label>
                                    <Input type="email" value={editForm.email} onChange={e => setEditForm({ ...editForm, email: e.target.value })} className="rounded-xl h-10" />
                                </div>
                                {user.aadhaarVerified && (
                                    <div className="flex items-center gap-2 bg-green-50 p-3 rounded-xl">
                                        <CreditCard className="h-4 w-4 text-green-600" />
                                        <span className="text-sm text-green-700">Aadhaar: XXXX XXXX {user.aadhaar?.slice(-4) || '****'}</span>
                                        <CheckCircle className="h-4 w-4 text-green-500 ml-auto" />
                                    </div>
                                )}
                                <div className="flex gap-2 justify-end">
                                    <Button variant="ghost" onClick={() => setIsEditing(false)}>Cancel</Button>
                                    <Button variant="coral" onClick={saveProfile} className="gap-1.5"><Save className="h-3.5 w-3.5" /> Save Changes</Button>
                                </div>
                            </CardContent>
                        </Card>
                    </section>
                )}

                {/* Saved confirmation */}
                {editSaved && (
                    <section className="container max-w-4xl mx-auto px-4 -mt-3 mb-4">
                        <div className="bg-green-50 border border-green-200 rounded-xl p-3 flex items-center gap-2 animate-fade-in-scale">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            <span className="text-sm text-green-700 font-medium">Profile updated successfully!</span>
                        </div>
                    </section>
                )}

                {/* Quick Actions */}
                <section className="container max-w-4xl mx-auto px-4 -mt-6">
                    <div className="grid grid-cols-3 gap-3">
                        <Link href="/wallet" className="bg-white shadow-lg rounded-xl p-4 flex items-center gap-3 hover:shadow-xl transition-all duration-300 group animate-fade-in-up stagger-1">
                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                <Wallet className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <p className="font-semibold text-sm">Wallet</p>
                                <p className="text-xs text-muted-foreground">₹5,000</p>
                            </div>
                        </Link>
                        <Link href="/list-item" className="bg-white shadow-lg rounded-xl p-4 flex items-center gap-3 hover:shadow-xl transition-all duration-300 group animate-fade-in-up stagger-2">
                            <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                                <Plus className="h-5 w-5 text-secondary" />
                            </div>
                            <div>
                                <p className="font-semibold text-sm">Add Listing</p>
                                <p className="text-xs text-muted-foreground">List an item</p>
                            </div>
                        </Link>
                        <Link href="/claims" className="bg-white shadow-lg rounded-xl p-4 flex items-center gap-3 hover:shadow-xl transition-all duration-300 group animate-fade-in-up stagger-3">
                            <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                                <Shield className="h-5 w-5 text-amber-600" />
                            </div>
                            <div>
                                <p className="font-semibold text-sm">Claims</p>
                                <p className="text-xs text-muted-foreground">File a claim</p>
                            </div>
                        </Link>
                    </div>
                </section>

                {/* Tabs */}
                <section className="container max-w-4xl mx-auto px-4 py-8">
                    <div className="flex gap-1 bg-muted/50 p-1 rounded-xl mb-6">
                        {[
                            { key: 'orders', label: 'My Orders', icon: ShoppingBag },
                            { key: 'listings', label: 'My Listings', icon: Package },
                            { key: 'reviews', label: 'Reviews', icon: Star },
                        ].map(({ key, label, icon: Icon }) => (
                            <button
                                key={key}
                                onClick={() => setActiveTab(key as any)}
                                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${activeTab === key ? 'bg-white shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'
                                    }`}
                            >
                                <Icon className="h-4 w-4" />
                                {label}
                            </button>
                        ))}
                    </div>

                    {/* Orders Tab */}
                    {activeTab === 'orders' && (
                        <div className="space-y-3 animate-fade-in-up">
                            {orders.map(order => {
                                const s = statusConfig[order.status];
                                const StatusIcon = s.icon;
                                return (
                                    <Card key={order.id} className="border-0 shadow-md rounded-xl hover:shadow-lg transition-all duration-300">
                                        <CardContent className="p-4">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
                                                        <ShoppingBag className="h-6 w-6 text-muted-foreground" />
                                                    </div>
                                                    <div>
                                                        <h4 className="font-semibold text-sm">{order.item}</h4>
                                                        <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
                                                            <span>From {order.owner}</span>
                                                            <span>•</span>
                                                            <span>{new Date(order.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
                                                            {order.type === 'rent' && (
                                                                <>
                                                                    <span>•</span>
                                                                    <span>{order.days} days</span>
                                                                </>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="text-right flex items-center gap-3">
                                                    <div>
                                                        <p className="font-bold text-sm">
                                                            {order.price === 0 ? 'FREE' : `₹${order.price.toLocaleString('en-IN')}`}
                                                        </p>
                                                        <span className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full font-medium ${s.class}`}>
                                                            <StatusIcon className="h-3 w-3" />
                                                            {s.label}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                );
                            })}
                            {orders.length === 0 && (
                                <div className="text-center py-12 text-muted-foreground">
                                    <ShoppingBag className="h-12 w-12 mx-auto mb-3 opacity-30" />
                                    <p className="font-medium">No orders yet</p>
                                    <p className="text-sm">Browse items and start renting or buying!</p>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Listings Tab */}
                    {activeTab === 'listings' && (
                        <div className="space-y-3 animate-fade-in-up">
                            {myListings.length > 0 ? (
                                myListings.map((item: any) => (
                                    <Card key={item.id} className="border-0 shadow-md rounded-xl hover:shadow-lg transition-all duration-300">
                                        <CardContent className="p-4">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
                                                        <Package className="h-6 w-6 text-muted-foreground" />
                                                    </div>
                                                    <div>
                                                        <h4 className="font-semibold text-sm">{item.title}</h4>
                                                        <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
                                                            <span className="capitalize">{item.type}</span>
                                                            <span>•</span>
                                                            <span>{item.category}</span>
                                                            <span>•</span>
                                                            <span>{item.location}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <p className="font-bold text-sm">
                                                    {item.price === 0 ? 'FREE' : `₹${Number(item.price).toLocaleString('en-IN')}`}
                                                    {item.type === 'rent' && <span className="text-xs font-normal text-muted-foreground">/day</span>}
                                                </p>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))
                            ) : (
                                <div className="text-center py-12 text-muted-foreground">
                                    <Package className="h-12 w-12 mx-auto mb-3 opacity-30" />
                                    <p className="font-medium">No listings yet</p>
                                    <p className="text-sm mb-4">Start sharing your items with the community!</p>
                                    <Button asChild variant="coral">
                                        <Link href="/list-item">
                                            <Plus className="h-4 w-4 mr-1" /> Add Your First Listing
                                        </Link>
                                    </Button>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Reviews Tab */}
                    {activeTab === 'reviews' && (() => {
                        const defaultReviews = [
                            { name: "Priya S.", rating: 5, text: "Great renter! Returned the item in perfect condition. Highly recommend.", date: "Feb 12, 2026" },
                            { name: "Rahul K.", rating: 5, text: "Very responsive and punctual. Would lend again!", date: "Feb 8, 2026" },
                            { name: "Sneha M.", rating: 4, text: "Good communication. Picked up on time.", date: "Feb 3, 2026" },
                        ];
                        const userReviews = JSON.parse(localStorage.getItem("sharehub_reviews") || "[]").map((r: any) => ({
                            name: r.reviewerName || "Anonymous",
                            rating: r.rating,
                            text: r.text || "No comment provided.",
                            date: new Date(r.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
                        }));
                        const allReviews = [...userReviews.reverse(), ...defaultReviews];

                        return (
                            <div className="space-y-3 animate-fade-in-up">
                                {allReviews.length > 0 && (
                                    <div className="flex items-center justify-between mb-2">
                                        <p className="text-sm text-muted-foreground">{allReviews.length} review{allReviews.length !== 1 ? 's' : ''}</p>
                                        <div className="flex items-center gap-1">
                                            <Star className="h-4 w-4 text-amber-400 fill-current" />
                                            <span className="text-sm font-semibold">
                                                {(allReviews.reduce((sum: number, r: any) => sum + r.rating, 0) / allReviews.length).toFixed(1)}
                                            </span>
                                            <span className="text-xs text-muted-foreground">avg</span>
                                        </div>
                                    </div>
                                )}
                                {allReviews.map((review: any, i: number) => (
                                    <Card key={i} className="border-0 shadow-md rounded-xl">
                                        <CardContent className="p-4">
                                            <div className="flex items-start gap-3">
                                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary flex-shrink-0">
                                                    {review.name[0]}
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2">
                                                        <span className="font-semibold text-sm">{review.name}</span>
                                                        <div className="flex">
                                                            {Array.from({ length: 5 }).map((_, j) => (
                                                                <Star key={j} className={`h-3.5 w-3.5 ${j < review.rating ? 'text-amber-400 fill-current' : 'text-gray-200'}`} />
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <p className="text-sm text-foreground/70 mt-1">{review.text}</p>
                                                    <p className="text-xs text-muted-foreground mt-1">{review.date}</p>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        );
                    })()}
                </section>
            </main>
            <Footer />
        </div>
    );
}
