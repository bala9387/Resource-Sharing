"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
    Wallet, ArrowUpRight, ArrowDownLeft, Shield, Lock, Clock,
    ChevronRight, IndianRupee, AlertTriangle, CheckCircle, Eye
} from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

interface Transaction {
    id: string;
    type: 'deposit_hold' | 'deposit_release' | 'deposit_claim' | 'top_up' | 'payment';
    title: string;
    amount: number;
    date: string;
    status: 'completed' | 'held' | 'pending' | 'claimed';
    itemName?: string;
    rentalId?: string;
}

const mockTransactions: Transaction[] = [
    { id: 'T001', type: 'deposit_hold', title: 'Security Deposit Held', amount: -2500, date: '2026-02-18', status: 'held', itemName: 'DJ Controller Pioneer', rentalId: 'R001' },
    { id: 'T002', type: 'payment', title: 'Rental Payment', amount: -1500, date: '2026-02-18', status: 'completed', itemName: 'DJ Controller Pioneer' },
    { id: 'T003', type: 'deposit_release', title: 'Deposit Released', amount: 5000, date: '2026-02-15', status: 'completed', itemName: 'DSLR Camera Canon' },
    { id: 'T004', type: 'deposit_hold', title: 'Security Deposit Held', amount: -5000, date: '2026-02-12', status: 'completed', itemName: 'DSLR Camera Canon', rentalId: 'R002' },
    { id: 'T005', type: 'top_up', title: 'Wallet Top Up', amount: 10000, date: '2026-02-10', status: 'completed' },
    { id: 'T006', type: 'deposit_claim', title: 'Deposit Claimed by Lender', amount: -3000, date: '2026-02-05', status: 'claimed', itemName: 'Camping Tent 4-Person', rentalId: 'R003' },
    { id: 'T007', type: 'payment', title: 'Rental Payment', amount: -600, date: '2026-02-05', status: 'completed', itemName: 'Camping Tent 4-Person' },
];

const statusConfig = {
    completed: { label: 'Completed', class: 'bg-primary/10 text-primary' },
    held: { label: 'Held', class: 'bg-amber-100 text-amber-700' },
    pending: { label: 'Pending', class: 'bg-blue-100 text-blue-700' },
    claimed: { label: 'Claimed', class: 'bg-red-100 text-red-700' },
};

const typeIcon = {
    deposit_hold: Lock,
    deposit_release: CheckCircle,
    deposit_claim: AlertTriangle,
    top_up: ArrowDownLeft,
    payment: ArrowUpRight,
};

export default function WalletPage() {
    const [balance, setBalance] = useState(0);
    const [heldAmount, setHeldAmount] = useState(0);

    useEffect(() => {
        // Calculate from localStorage or use defaults
        const walletData = localStorage.getItem('sharehub_wallet');
        if (walletData) {
            const data = JSON.parse(walletData);
            setBalance(data.balance);
            setHeldAmount(data.heldAmount);
        } else {
            setBalance(6400);
            setHeldAmount(2500);
            localStorage.setItem('sharehub_wallet', JSON.stringify({ balance: 6400, heldAmount: 2500 }));
        }
    }, []);

    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1 page-transition">
                {/* Wallet Header */}
                <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-12 px-4">
                    <div className="container max-w-4xl mx-auto">
                        <div className="flex items-center gap-3 mb-6 animate-fade-in-up">
                            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                                <Wallet className="h-6 w-6" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold">My Wallet</h1>
                                <p className="text-white/60 text-sm">Manage your balance &amp; security deposits</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-in-up stagger-1">
                            {/* Available Balance */}
                            <Card className="bg-white/10 border-white/10 backdrop-blur-sm text-white rounded-2xl">
                                <CardContent className="p-5">
                                    <p className="text-white/60 text-sm mb-1">Available Balance</p>
                                    <p className="text-3xl font-bold flex items-center">
                                        <IndianRupee className="h-6 w-6 mr-1" />
                                        {balance.toLocaleString('en-IN')}
                                    </p>
                                    <Button className="mt-3 bg-white/20 hover:bg-white/30 text-white border-0 text-xs h-8">
                                        <ArrowDownLeft className="h-3 w-3 mr-1" /> Add Money
                                    </Button>
                                </CardContent>
                            </Card>

                            {/* Held as Deposit */}
                            <Card className="bg-amber-500/20 border-amber-400/20 backdrop-blur-sm text-white rounded-2xl">
                                <CardContent className="p-5">
                                    <p className="text-amber-200/80 text-sm mb-1 flex items-center gap-1">
                                        <Lock className="h-3 w-3" /> Security Deposits Held
                                    </p>
                                    <p className="text-3xl font-bold flex items-center">
                                        <IndianRupee className="h-6 w-6 mr-1" />
                                        {heldAmount.toLocaleString('en-IN')}
                                    </p>
                                    <p className="text-amber-200/60 text-xs mt-2">50% of item value • Released after return</p>
                                </CardContent>
                            </Card>

                            {/* Quick Actions */}
                            <Card className="bg-white/10 border-white/10 backdrop-blur-sm text-white rounded-2xl">
                                <CardContent className="p-5 space-y-2">
                                    <p className="text-white/60 text-sm mb-2">Quick Actions</p>
                                    <Button asChild className="w-full justify-between bg-white/10 hover:bg-white/20 text-white border-0 h-10 text-sm">
                                        <Link href="/claims">
                                            <span className="flex items-center gap-2"><AlertTriangle className="h-4 w-4" /> File a Claim</span>
                                            <ChevronRight className="h-4 w-4" />
                                        </Link>
                                    </Button>
                                    <Button asChild className="w-full justify-between bg-white/10 hover:bg-white/20 text-white border-0 h-10 text-sm">
                                        <Link href="/protection">
                                            <span className="flex items-center gap-2"><Shield className="h-4 w-4" /> Protection Plans</span>
                                            <ChevronRight className="h-4 w-4" />
                                        </Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </section>

                {/* How Security Deposits Work */}
                <section className="container max-w-4xl mx-auto px-4 py-10">
                    <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/50 rounded-2xl p-6 mb-10 animate-fade-in-up">
                        <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                            <Shield className="h-5 w-5 text-amber-600" />
                            How Security Deposits Work
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                            <div className="flex items-start gap-3">
                                <span className="w-7 h-7 rounded-full bg-amber-200 text-amber-800 text-xs font-bold flex items-center justify-center flex-shrink-0">1</span>
                                <div>
                                    <strong className="block">50% Held at Booking</strong>
                                    <span className="text-muted-foreground">When you rent an item, 50% of its original value is held from your wallet as a security deposit.</span>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="w-7 h-7 rounded-full bg-amber-200 text-amber-800 text-xs font-bold flex items-center justify-center flex-shrink-0">2</span>
                                <div>
                                    <strong className="block">AI Verifies Returns</strong>
                                    <span className="text-muted-foreground">When the item is returned, the lender can file a damage/theft claim. Our AI evaluates the evidence.</span>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="w-7 h-7 rounded-full bg-amber-200 text-amber-800 text-xs font-bold flex items-center justify-center flex-shrink-0">3</span>
                                <div>
                                    <strong className="block">Deposit Released or Transferred</strong>
                                    <span className="text-muted-foreground">If no issues, the deposit returns to you. If damage/theft is confirmed, it&apos;s transferred to the lender.</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Active Deposits */}
                    <div className="mb-8">
                        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                            <Lock className="h-5 w-5 text-amber-600" />
                            Active Security Deposits
                        </h3>
                        {mockTransactions.filter(t => t.status === 'held').length > 0 ? (
                            <div className="space-y-3">
                                {mockTransactions.filter(t => t.status === 'held').map(t => (
                                    <div key={t.id} className="bg-white rounded-2xl border border-amber-200/50 p-4 flex items-center justify-between hover:shadow-md transition-shadow">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                                                <Lock className="h-5 w-5 text-amber-600" />
                                            </div>
                                            <div>
                                                <p className="font-medium">{t.itemName}</p>
                                                <p className="text-xs text-muted-foreground">Held until item is returned • {t.date}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-amber-700">₹{Math.abs(t.amount).toLocaleString('en-IN')}</p>
                                            <span className="text-[10px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-semibold">HELD</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-muted-foreground text-sm">No active security deposits.</p>
                        )}
                    </div>

                    {/* Transaction History */}
                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                        <Clock className="h-5 w-5 text-primary" />
                        Transaction History
                    </h3>
                    <div className="space-y-2">
                        {mockTransactions.map((t, i) => {
                            const Icon = typeIcon[t.type];
                            const statusStyle = statusConfig[t.status];
                            return (
                                <div key={t.id} className="bg-white rounded-2xl border border-border/50 p-4 flex items-center justify-between hover:shadow-md transition-all duration-300 animate-fade-in-up" style={{ animationDelay: `${i * 0.05}s` }}>
                                    <div className="flex items-center gap-3">
                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${t.amount > 0 ? 'bg-primary/10' : t.status === 'claimed' ? 'bg-red-50' : 'bg-muted'
                                            }`}>
                                            <Icon className={`h-5 w-5 ${t.amount > 0 ? 'text-primary' : t.status === 'claimed' ? 'text-red-500' : 'text-muted-foreground'
                                                }`} />
                                        </div>
                                        <div>
                                            <p className="font-medium text-sm">{t.title}</p>
                                            <p className="text-xs text-muted-foreground">
                                                {t.itemName && <>{t.itemName} • </>}{t.date}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className={`font-bold text-sm ${t.amount > 0 ? 'text-primary' : t.status === 'claimed' ? 'text-red-600' : 'text-foreground'}`}>
                                            {t.amount > 0 ? '+' : ''}₹{Math.abs(t.amount).toLocaleString('en-IN')}
                                        </p>
                                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${statusStyle.class}`}>
                                            {statusStyle.label}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
