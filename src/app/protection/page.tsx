"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, ShieldCheck, ShieldAlert, Check, X, ChevronLeft, HelpCircle, IndianRupee, Clock, FileText, Phone } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const plans = [
    {
        id: 'basic',
        name: 'Basic Protection',
        price: 49,
        priceLabel: '₹49 / rental',
        icon: Shield,
        color: 'from-slate-500 to-slate-600',
        cardBg: 'bg-white',
        covers: [
            { text: 'Minor scratches & surface wear', covered: true },
            { text: 'Manufacturing defects during rental', covered: true },
            { text: 'Coverage up to ₹2,000', covered: true },
            { text: 'Water or liquid damage', covered: false },
            { text: 'Accidental drops or impact damage', covered: false },
            { text: 'Theft or stolen items', covered: false },
            { text: 'Lost items', covered: false },
        ],
        claimProcess: 'Submit photos within 24 hours of return. Claims processed in 3-5 business days.',
    },
    {
        id: 'standard',
        name: 'Standard Protection',
        price: 149,
        priceLabel: '₹149 / rental',
        icon: ShieldCheck,
        color: 'from-primary to-teal-600',
        cardBg: 'bg-white ring-2 ring-primary/20',
        badge: 'Most Popular',
        covers: [
            { text: 'Minor scratches & surface wear', covered: true },
            { text: 'Manufacturing defects during rental', covered: true },
            { text: 'Coverage up to ₹10,000', covered: true },
            { text: 'Water or liquid damage', covered: true },
            { text: 'Accidental drops or impact damage', covered: true },
            { text: 'Theft or stolen items', covered: false },
            { text: 'Lost items', covered: false },
        ],
        claimProcess: 'Submit photos within 48 hours. Claims processed in 2-3 business days. Dedicated support line.',
    },
    {
        id: 'premium',
        name: 'Premium Protection',
        price: 299,
        priceLabel: '₹299 / rental',
        icon: ShieldAlert,
        color: 'from-amber-500 to-orange-500',
        cardBg: 'bg-gradient-to-br from-amber-50 to-orange-50 ring-2 ring-amber-300/30',
        badge: 'Full Cover',
        covers: [
            { text: 'Minor scratches & surface wear', covered: true },
            { text: 'Manufacturing defects during rental', covered: true },
            { text: 'Coverage up to ₹50,000', covered: true },
            { text: 'Water or liquid damage', covered: true },
            { text: 'Accidental drops or impact damage', covered: true },
            { text: 'Theft or stolen items', covered: true },
            { text: 'Lost items', covered: true },
        ],
        claimProcess: 'File a claim anytime. Priority processing in 24 hours. Police report required for theft claims. Personal claim manager assigned.',
    },
];

const faqs = [
    {
        q: "What happens if an item is stolen during rental?",
        a: "If you have Premium Protection, file a claim with a police FIR copy. We'll verify and reimburse up to ₹50,000 within 24 hours. Standard and Basic plans do not cover theft.",
    },
    {
        q: "What if I accidentally damage the item?",
        a: "Standard and Premium plans cover accidental damage. Take photos of the damage, submit a claim through the app, and we'll handle the rest. The lender gets compensated and you're covered.",
    },
    {
        q: "How long does the claim process take?",
        a: "Basic: 3-5 business days. Standard: 2-3 business days. Premium: 24 hours (priority processing).",
    },
    {
        q: "Is the protection plan mandatory?",
        a: "A minimum Basic Protection plan is required for all rentals. This ensures both the lender and borrower are protected against minor issues.",
    },
    {
        q: "What counts as 'normal wear and tear' vs damage?",
        a: "Normal wear means minor cosmetic changes from regular use. Damage means functional impairment, broken parts, deep scratches, or anything that reduces the item's usability. Our team assesses each case individually.",
    },
    {
        q: "Can I upgrade my plan after booking?",
        a: "Yes! You can upgrade your protection plan anytime before the rental period ends. The price difference will be charged to your payment method.",
    },
];

export default function ProtectionPage() {
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">
                {/* Hero Section */}
                <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 px-4">
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA2MCAwIEwgMCAwIDAgNjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50" />
                    <div className="container max-w-4xl mx-auto text-center relative z-10">
                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6 animate-fade-in-scale">
                            <Shield className="h-4 w-4 text-primary" />
                            <span className="text-sm font-medium">ShareHub Protection Plans</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in-up">
                            Rent with <span className="bg-gradient-to-r from-primary to-teal-400 bg-clip-text text-transparent">complete peace of mind</span>
                        </h1>
                        <p className="text-lg text-white/70 max-w-2xl mx-auto animate-fade-in-up stagger-1">
                            Every rental on ShareHub comes with protection. Choose a plan that fits your needs — from basic coverage to full theft &amp; damage protection.
                        </p>
                    </div>
                </section>

                {/* Plans Grid */}
                <section className="container max-w-6xl mx-auto px-4 -mt-10 relative z-20 mb-16">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {plans.map((plan, index) => {
                            const PlanIcon = plan.icon;
                            return (
                                <Card key={plan.id} className={`${plan.cardBg} shadow-xl rounded-2xl overflow-hidden animate-fade-in-up border-0`} style={{ animationDelay: `${index * 0.15}s` }}>
                                    {/* Header */}
                                    <div className={`bg-gradient-to-r ${plan.color} p-5 text-white relative`}>
                                        {plan.badge && (
                                            <span className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm text-xs font-bold px-2 py-1 rounded-full">
                                                {plan.badge}
                                            </span>
                                        )}
                                        <PlanIcon className="h-8 w-8 mb-2" />
                                        <h3 className="text-xl font-bold">{plan.name}</h3>
                                        <div className="mt-2">
                                            <span className="text-3xl font-bold">₹{plan.price}</span>
                                            <span className="text-white/70 text-sm ml-1">/ rental</span>
                                        </div>
                                    </div>
                                    <CardContent className="p-5 space-y-4">
                                        <div className="space-y-2.5">
                                            {plan.covers.map((item, i) => (
                                                <div key={i} className="flex items-start gap-2.5 text-sm">
                                                    {item.covered ? (
                                                        <Check className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                                                    ) : (
                                                        <X className="h-4 w-4 text-muted-foreground/40 flex-shrink-0 mt-0.5" />
                                                    )}
                                                    <span className={item.covered ? 'text-foreground' : 'text-muted-foreground/50 line-through'}>
                                                        {item.text}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="pt-3 border-t">
                                            <p className="text-xs text-muted-foreground leading-relaxed">
                                                <strong>Claim Process:</strong> {plan.claimProcess}
                                            </p>
                                        </div>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                </section>

                {/* How It Works */}
                <section className="bg-accent/50 py-16 px-4">
                    <div className="container max-w-4xl mx-auto">
                        <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">How protection works</h2>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                            {[
                                { icon: Shield, title: "Choose a plan", desc: "Select your protection level when booking a rental", step: 1 },
                                { icon: Clock, title: "Use the item", desc: "Enjoy your rental with peace of mind", step: 2 },
                                { icon: FileText, title: "File a claim", desc: "If something goes wrong, submit a claim with photos or FIR", step: 3 },
                                { icon: IndianRupee, title: "Get covered", desc: "We process your claim and compensate the lender", step: 4 },
                            ].map(({ icon: Icon, title, desc, step }) => (
                                <div key={step} className="text-center animate-fade-in-up" style={{ animationDelay: `${step * 0.1}s` }}>
                                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-3 relative">
                                        <Icon className="h-6 w-6 text-primary" />
                                        <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center">{step}</span>
                                    </div>
                                    <h4 className="font-semibold mb-1">{title}</h4>
                                    <p className="text-sm text-muted-foreground">{desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* FAQs */}
                <section className="container max-w-3xl mx-auto px-4 py-16">
                    <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">Frequently asked questions</h2>
                    <div className="space-y-3">
                        {faqs.map((faq, index) => (
                            <div key={index} className="bg-white rounded-2xl border border-border/50 overflow-hidden transition-shadow duration-300 hover:shadow-md">
                                <button
                                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                                    className="w-full flex items-center justify-between p-5 text-left"
                                >
                                    <span className="font-medium pr-4">{faq.q}</span>
                                    <HelpCircle className={`h-5 w-5 flex-shrink-0 text-muted-foreground transition-transform duration-300 ${openFaq === index ? 'rotate-180 text-primary' : ''}`} />
                                </button>
                                {openFaq === index && (
                                    <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed animate-fade-in-up">
                                        {faq.a}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>

                {/* Contact CTA */}
                <section className="bg-gradient-to-r from-primary to-teal-600 text-white py-12 px-4">
                    <div className="container max-w-3xl mx-auto text-center">
                        <Phone className="h-8 w-8 mx-auto mb-4 opacity-80" />
                        <h2 className="text-2xl font-bold mb-2">Need help with a claim?</h2>
                        <p className="text-white/80 mb-6">Our protection team is available 7 days a week to help you.</p>
                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                            <Button className="bg-white text-primary hover:bg-white/90 font-semibold px-6">
                                <Phone className="mr-2 h-4 w-4" />
                                Call 1800-XXX-XXXX
                            </Button>
                            <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 px-6">
                                <FileText className="mr-2 h-4 w-4" />
                                File a Claim Online
                            </Button>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
