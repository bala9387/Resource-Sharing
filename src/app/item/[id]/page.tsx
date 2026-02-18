"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Star, Shield, Calendar, MessageCircle, User as UserIcon, Truck, Heart, Share2, ChevronLeft, ShieldCheck, ShieldAlert, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

const protectionPlans = [
    {
        id: 'basic',
        name: 'Basic',
        price: 49,
        icon: Shield,
        color: 'border-border hover:border-primary/30',
        selectedColor: 'border-primary bg-primary/5',
        badge: '',
        covers: [
            'Minor scratches & wear',
            'Up to ₹2,000 coverage',
        ],
        notCovered: ['Theft', 'Major damage', 'Water damage'],
    },
    {
        id: 'standard',
        name: 'Standard',
        price: 149,
        icon: ShieldCheck,
        color: 'border-border hover:border-primary/30',
        selectedColor: 'border-primary bg-primary/5',
        badge: 'Popular',
        covers: [
            'Accidental damage',
            'Water / liquid damage',
            'Up to ₹10,000 coverage',
        ],
        notCovered: ['Theft', 'Intentional misuse'],
    },
    {
        id: 'premium',
        name: 'Premium',
        price: 299,
        icon: ShieldAlert,
        color: 'border-border hover:border-amber-400/30',
        selectedColor: 'border-amber-500 bg-amber-50',
        badge: 'Full Cover',
        covers: [
            'Accidental damage',
            'Water / liquid damage',
            'Theft protection',
            'Lost item coverage',
            'Up to ₹50,000 coverage',
        ],
        notCovered: ['Intentional misuse'],
    },
];

export default function ItemPage() {
    const params = useParams();
    const router = useRouter();
    const id = Number(params?.id) || 1;
    const [selectedPlan, setSelectedPlan] = useState('standard');

    let type: 'rent' | 'buy' | 'free' = 'rent';
    if (id === 2 || id === 8) type = 'buy';
    if (id === 7 || id === 3) type = 'free';

    const item = {
        title: type === 'buy' ? "Sony A7III + 24-70mm Lens" : type === 'free' ? "Moving Boxes (10x)" : "Kärcher Pressure Washer",
        description: type === 'free' ? "Giving away these boxes after my move. Good condition. Pick up in Koramangala." : "Perfect condition. Includes all accessories, original box, and warranty card. Used for less than 6 months.",
        price: type === 'buy' ? 85000 : type === 'free' ? 0 : 500,
        type: type,
        location: "Koramangala, Bangalore",
        rating: 5.0,
        reviews: 42,
        images: [
            type === 'buy' ? "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1200&h=800" :
                type === 'free' ? "https://images.unsplash.com/photo-1600518464441-9154a4dea21e?auto=format&fit=crop&q=80&w=1200&h=800" :
                    "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?auto=format&fit=crop&q=80&w=1200&h=800"
        ],
        owner: {
            name: "Priya S.",
            responseRate: "100%",
            responseTime: "within 1 hour",
            verified: true,
        }
    };

    const badgeConfig = {
        buy: { label: "For Sale", class: "bg-[#4A90D9] text-white border-transparent" },
        free: { label: "Free", class: "bg-secondary text-white border-transparent" },
        rent: { label: "For Rent", class: "bg-primary text-white border-transparent" },
    };

    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="container flex-1 py-8 px-4 md:px-6 page-transition">
                {/* Back button */}
                <button
                    onClick={() => router.back()}
                    className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors duration-200 mb-6 group"
                >
                    <ChevronLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
                    Back
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column */}
                    <div className="lg:col-span-2 space-y-8 animate-fade-in-up">
                        {/* Image */}
                        <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-muted group">
                            <Image
                                src={item.images[0]}
                                alt={item.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            {/* Badge */}
                            <div className="absolute top-4 left-4">
                                <Badge className={`${badgeConfig[type].class} text-sm py-1 px-3 animate-fade-in-scale`}>
                                    {badgeConfig[type].label}
                                </Badge>
                            </div>

                            {/* Action buttons */}
                            <div className="absolute top-4 right-4 flex gap-2">
                                <button className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white hover:scale-110 transition-all duration-300 shadow-sm">
                                    <Heart className="h-5 w-5 text-foreground/60 hover:text-secondary" />
                                </button>
                                <button className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white hover:scale-110 transition-all duration-300 shadow-sm">
                                    <Share2 className="h-5 w-5 text-foreground/60" />
                                </button>
                            </div>
                        </div>

                        {/* Title & Info */}
                        <div className="animate-fade-in-up stagger-2">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h1 className="text-3xl font-bold mb-2">{item.title}</h1>
                                    <div className="flex items-center text-muted-foreground mb-4 gap-1">
                                        <MapPin className="h-4 w-4" />
                                        {item.location}
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 text-amber-500 font-semibold text-lg">
                                    <Star className="h-5 w-5 fill-current" />
                                    {item.rating}
                                    <span className="ml-1 text-muted-foreground text-sm font-normal">({item.reviews} reviews)</span>
                                </div>
                            </div>
                            <div className="text-foreground/70 leading-relaxed">
                                <p>{item.description}</p>
                            </div>
                        </div>

                        {/* Owner */}
                        <div className="border-t pt-8 animate-fade-in-up stagger-3">
                            <h3 className="text-xl font-semibold mb-4">
                                {type === 'buy' ? 'Seller' : type === 'free' ? 'Giver' : 'Lender'}
                            </h3>
                            <div className="flex items-center p-5 bg-accent rounded-2xl hover:shadow-md transition-all duration-300">
                                <div className="h-14 w-14 rounded-full bg-primary/20 flex items-center justify-center mr-4">
                                    <UserIcon className="h-7 w-7 text-primary" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-semibold text-lg flex items-center gap-2">
                                        {item.owner.name}
                                        {item.owner.verified && <Shield className="h-4 w-4 text-primary" />}
                                    </h4>
                                    <p className="text-sm text-muted-foreground">Response rate: {item.owner.responseRate} • Responds {item.owner.responseTime}</p>
                                </div>
                                <Button variant="outline" size="sm" className="group">
                                    <MessageCircle className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                                    Contact
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Booking */}
                    <div className="lg:col-span-1 animate-fade-in-up stagger-4">
                        <Card className="sticky top-24 shadow-xl border-0 bg-white/90 backdrop-blur-sm rounded-2xl overflow-hidden">
                            {/* Top color bar */}
                            <div className={`h-1.5 ${type === 'buy' ? 'bg-[#4A90D9]' : type === 'free' ? 'bg-secondary' : 'bg-primary'}`} />

                            <CardContent className="p-6 space-y-6">
                                <div className="flex justify-between items-baseline">
                                    <span className="text-3xl font-bold">{type === 'free' ? 'FREE' : `₹${item.price.toLocaleString('en-IN')}`}</span>
                                    {type === 'rent' && <span className="text-muted-foreground">/ day</span>}
                                </div>

                                {type === 'rent' && (
                                    <>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Dates</label>
                                            <div className="grid grid-cols-2 gap-2">
                                                <div>
                                                    <label className="text-xs text-muted-foreground">Start</label>
                                                    <input
                                                        type="date"
                                                        className="w-full p-2.5 rounded-xl border border-border focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                                                        min={new Date().toISOString().split('T')[0]}
                                                    />
                                                </div>
                                                <div>
                                                    <label className="text-xs text-muted-foreground">End</label>
                                                    <input
                                                        type="date"
                                                        className="w-full p-2.5 rounded-xl border border-border focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                                                        min={new Date().toISOString().split('T')[0]}
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Protection Plan Selector */}
                                        <div className="space-y-3 pt-4 border-t">
                                            <div className="flex items-center justify-between">
                                                <label className="text-sm font-semibold flex items-center gap-1.5">
                                                    <Shield className="h-4 w-4 text-primary" />
                                                    Protection Plan
                                                </label>
                                                <Link href="/protection" className="text-xs text-primary hover:underline">Learn more</Link>
                                            </div>
                                            <div className="space-y-2">
                                                {protectionPlans.map((plan) => {
                                                    const isSelected = selectedPlan === plan.id;
                                                    const PlanIcon = plan.icon;
                                                    return (
                                                        <button
                                                            key={plan.id}
                                                            onClick={() => setSelectedPlan(plan.id)}
                                                            className={`w-full text-left p-3 rounded-xl border-2 transition-all duration-300 ${isSelected ? plan.selectedColor : plan.color
                                                                }`}
                                                        >
                                                            <div className="flex items-center justify-between">
                                                                <div className="flex items-center gap-2">
                                                                    <PlanIcon className={`h-4 w-4 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`} />
                                                                    <span className="font-medium text-sm">{plan.name}</span>
                                                                    {plan.badge && (
                                                                        <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${plan.badge === 'Full Cover' ? 'bg-amber-100 text-amber-700' : 'bg-primary/10 text-primary'
                                                                            }`}>
                                                                            {plan.badge}
                                                                        </span>
                                                                    )}
                                                                </div>
                                                                <span className="font-bold text-sm">₹{plan.price}</span>
                                                            </div>
                                                            {isSelected && (
                                                                <div className="mt-2 space-y-1 animate-fade-in-up">
                                                                    {plan.covers.map((c, i) => (
                                                                        <div key={i} className="flex items-center gap-1.5 text-xs text-foreground/70">
                                                                            <Check className="h-3 w-3 text-primary flex-shrink-0" />
                                                                            {c}
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            )}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>

                                        <div className="space-y-3 pt-4 border-t">
                                            <div className="flex justify-between text-sm">
                                                <span>₹{item.price} x 3 days</span>
                                                <span>₹{(item.price * 3).toLocaleString('en-IN')}</span>
                                            </div>
                                            <div className="flex justify-between text-sm">
                                                <span>Service fee</span>
                                                <span>₹99</span>
                                            </div>
                                            <div className="flex justify-between text-sm">
                                                <span>{protectionPlans.find(p => p.id === selectedPlan)?.name} Protection</span>
                                                <span>₹{protectionPlans.find(p => p.id === selectedPlan)?.price}</span>
                                            </div>
                                            <div className="flex justify-between font-bold text-lg pt-3 border-t">
                                                <span>Total</span>
                                                <span>₹{(item.price * 3 + 99 + (protectionPlans.find(p => p.id === selectedPlan)?.price || 0)).toLocaleString('en-IN')}</span>
                                            </div>
                                        </div>
                                        <Button className="w-full h-12 text-base group" variant="hygglo" asChild>
                                            <Link href="/booking/success">
                                                Request to rent
                                            </Link>
                                        </Button>
                                    </>
                                )}

                                {type === 'buy' && (
                                    <div className="space-y-4">
                                        <div className="flex items-center text-sm text-muted-foreground gap-2">
                                            <Truck className="h-4 w-4" />
                                            Shipping available from ₹199
                                        </div>
                                        <div className="space-y-3 pt-4 border-t">
                                            <div className="flex justify-between text-sm">
                                                <span>Item Price</span>
                                                <span>₹{item.price.toLocaleString('en-IN')}</span>
                                            </div>
                                            <div className="flex justify-between text-sm">
                                                <span>Buyer Protection</span>
                                                <span>₹499</span>
                                            </div>
                                            <div className="flex justify-between font-bold text-lg pt-3 border-t">
                                                <span>Total</span>
                                                <span>₹{(item.price + 499).toLocaleString('en-IN')}</span>
                                            </div>
                                        </div>
                                        <Button className="w-full h-12 text-base bg-[#4A90D9] hover:bg-[#3A80C9] group" asChild>
                                            <Link href="/booking/success">
                                                Buy Now
                                            </Link>
                                        </Button>
                                    </div>
                                )}

                                {type === 'free' && (
                                    <div className="space-y-4">
                                        <p className="text-sm text-muted-foreground">
                                            This item is being given away for free. Contact the owner to arrange pickup.
                                        </p>
                                        <Button className="w-full h-12 text-base" variant="coral" asChild>
                                            <Link href="/booking/success">
                                                Request Item
                                            </Link>
                                        </Button>
                                    </div>
                                )}

                                <p className="text-xs text-center text-muted-foreground">You won&apos;t be charged yet</p>
                            </CardContent>
                        </Card>

                        <div className="mt-6 flex items-center justify-center gap-2 text-sm text-primary bg-accent p-4 rounded-2xl animate-fade-in-up stagger-5">
                            <Shield className="h-4 w-4" />
                            <span className="font-medium">Protected by ShareHub Guarantee</span>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
