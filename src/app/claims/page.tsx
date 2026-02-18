"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
    AlertTriangle, Upload, Camera, MessageSquare, Shield,
    CheckCircle, XCircle, Clock, Bot, ArrowRight, Loader2
} from "lucide-react";
import { useState } from "react";

type ClaimStep = 'form' | 'analyzing' | 'result';
type ClaimResult = 'approved' | 'rejected' | null;

interface ClaimFormData {
    rentalId: string;
    issueType: 'damaged' | 'stolen' | 'missing_parts' | '';
    description: string;
    hasPhotos: boolean;
    hasFir: boolean;
}

export default function ClaimsPage() {
    const [step, setStep] = useState<ClaimStep>('form');
    const [result, setResult] = useState<ClaimResult>(null);
    const [form, setForm] = useState<ClaimFormData>({
        rentalId: '',
        issueType: '',
        description: '',
        hasPhotos: false,
        hasFir: false,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStep('analyzing');

        // Simulate AI analysis
        setTimeout(() => {
            // AI decision logic: approve if sufficient evidence
            const hasEvidence = form.description.length > 20;
            const hasDocs = form.hasPhotos || form.hasFir;
            const isApproved = hasEvidence && hasDocs;

            setResult(isApproved ? 'approved' : 'rejected');
            setStep('result');
        }, 4000);
    };

    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1 page-transition">
                {/* Header */}
                <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-12 px-4">
                    <div className="container max-w-3xl mx-auto animate-fade-in-up">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 rounded-2xl bg-red-500/20 flex items-center justify-center">
                                <AlertTriangle className="h-6 w-6 text-red-400" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold">AI Damage & Theft Claims</h1>
                                <p className="text-white/60 text-sm">File a claim and our AI will evaluate it instantly</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="container max-w-3xl mx-auto px-4 py-10">
                    {/* Step Indicator */}
                    <div className="flex items-center justify-center gap-2 mb-10">
                        {[
                            { label: 'File Claim', stepKey: 'form' },
                            { label: 'AI Analysis', stepKey: 'analyzing' },
                            { label: 'Decision', stepKey: 'result' },
                        ].map((s, i) => {
                            const isActive = step === s.stepKey;
                            const isPast = (step === 'analyzing' && i === 0) || (step === 'result' && i < 2);
                            return (
                                <div key={s.stepKey} className="flex items-center gap-2">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-500 ${isPast ? 'bg-primary text-white' : isActive ? 'bg-primary text-white animate-pulse' : 'bg-muted text-muted-foreground'
                                        }`}>
                                        {isPast ? <CheckCircle className="h-4 w-4" /> : i + 1}
                                    </div>
                                    <span className={`text-sm font-medium hidden sm:block ${isActive || isPast ? 'text-foreground' : 'text-muted-foreground'}`}>
                                        {s.label}
                                    </span>
                                    {i < 2 && <div className={`w-12 h-0.5 ${isPast ? 'bg-primary' : 'bg-muted'}`} />}
                                </div>
                            );
                        })}
                    </div>

                    {/* Form Step */}
                    {step === 'form' && (
                        <Card className="shadow-xl border-0 rounded-2xl animate-fade-in-up">
                            <CardContent className="p-6">
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    {/* Rental ID */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold">Rental ID *</label>
                                        <input
                                            type="text"
                                            placeholder="e.g. R001"
                                            value={form.rentalId}
                                            onChange={e => setForm({ ...form, rentalId: e.target.value })}
                                            className="w-full p-3 rounded-xl border border-border focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                                            required
                                        />
                                    </div>

                                    {/* Issue Type */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold">Type of Issue *</label>
                                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                            {[
                                                { key: 'damaged', label: 'Item Damaged', icon: AlertTriangle, color: 'border-amber-300 bg-amber-50 text-amber-700' },
                                                { key: 'stolen', label: 'Item Stolen', icon: XCircle, color: 'border-red-300 bg-red-50 text-red-700' },
                                                { key: 'missing_parts', label: 'Missing Parts', icon: Clock, color: 'border-blue-300 bg-blue-50 text-blue-700' },
                                            ].map(({ key, label, icon: Icon, color }) => (
                                                <button
                                                    key={key}
                                                    type="button"
                                                    onClick={() => setForm({ ...form, issueType: key as ClaimFormData['issueType'] })}
                                                    className={`p-4 rounded-xl border-2 text-left transition-all duration-300 ${form.issueType === key ? color : 'border-border hover:border-muted-foreground/30'
                                                        }`}
                                                >
                                                    <Icon className="h-5 w-5 mb-2" />
                                                    <span className="text-sm font-medium block">{label}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Description */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold">Describe what happened *</label>
                                        <textarea
                                            placeholder="Please provide details about the damage, theft, or missing parts. Include when you noticed the issue and any relevant context..."
                                            value={form.description}
                                            onChange={e => setForm({ ...form, description: e.target.value })}
                                            className="w-full p-3 rounded-xl border border-border focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm min-h-[120px] resize-none"
                                            required
                                        />
                                        <p className="text-xs text-muted-foreground">Minimum 20 characters for AI evaluation</p>
                                    </div>

                                    {/* Evidence Upload */}
                                    <div className="space-y-3">
                                        <label className="text-sm font-semibold">Supporting Evidence</label>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            <label className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${form.hasPhotos ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/30'}`}>
                                                <input
                                                    type="checkbox"
                                                    checked={form.hasPhotos}
                                                    onChange={e => setForm({ ...form, hasPhotos: e.target.checked })}
                                                    className="w-5 h-5 rounded border-border text-primary cursor-pointer"
                                                />
                                                <Camera className="h-5 w-5 text-muted-foreground" />
                                                <div>
                                                    <span className="text-sm font-medium block">Photos / Videos</span>
                                                    <span className="text-xs text-muted-foreground">Upload damage evidence</span>
                                                </div>
                                            </label>
                                            <label className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${form.hasFir ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/30'}`}>
                                                <input
                                                    type="checkbox"
                                                    checked={form.hasFir}
                                                    onChange={e => setForm({ ...form, hasFir: e.target.checked })}
                                                    className="w-5 h-5 rounded border-border text-primary cursor-pointer"
                                                />
                                                <Shield className="h-5 w-5 text-muted-foreground" />
                                                <div>
                                                    <span className="text-sm font-medium block">Police FIR</span>
                                                    <span className="text-xs text-muted-foreground">Required for theft claims</span>
                                                </div>
                                            </label>
                                        </div>
                                    </div>

                                    {form.hasPhotos && (
                                        <div>
                                            <label className="border-2 border-dashed rounded-xl p-6 text-center text-muted-foreground hover:border-primary/30 transition-colors cursor-pointer block">
                                                <input
                                                    type="file"
                                                    accept="image/*,video/*"
                                                    multiple
                                                    className="hidden"
                                                    onChange={(e) => {
                                                        if (e.target.files && e.target.files.length > 0) {
                                                            const names = Array.from(e.target.files).map(f => f.name);
                                                            alert(`Selected: ${names.join(', ')}`);
                                                        }
                                                    }}
                                                />
                                                <Upload className="h-8 w-8 mx-auto mb-2 opacity-50" />
                                                <p className="text-sm font-medium">Click to upload photos or videos</p>
                                                <p className="text-xs">PNG, JPG, MP4 up to 10MB each</p>
                                            </label>
                                        </div>
                                    )}

                                    {/* Info Box */}
                                    <div className="bg-blue-50 border border-blue-200/50 rounded-xl p-4 text-sm text-blue-800">
                                        <p className="font-semibold flex items-center gap-1.5 mb-1">
                                            <Bot className="h-4 w-4" /> AI-Powered Evaluation
                                        </p>
                                        <p className="text-blue-700">
                                            Our AI system will evaluate your claim based on the evidence provided. If approved,
                                            the security deposit (50% of item value) will be automatically transferred from the
                                            renter&apos;s wallet to your account.
                                        </p>
                                    </div>

                                    <Button type="submit" className="w-full h-12 text-base" variant="coral" disabled={!form.rentalId || !form.issueType || form.description.length < 20}>
                                        Submit Claim for AI Review
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    )}

                    {/* Analyzing Step */}
                    {step === 'analyzing' && (
                        <Card className="shadow-xl border-0 rounded-2xl animate-fade-in-scale">
                            <CardContent className="p-10 text-center">
                                <div className="relative w-24 h-24 mx-auto mb-6">
                                    <div className="absolute inset-0 border-4 border-primary/20 rounded-full" />
                                    <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                                    <div className="absolute inset-3 bg-primary/10 rounded-full flex items-center justify-center">
                                        <Bot className="h-8 w-8 text-primary" />
                                    </div>
                                </div>
                                <h2 className="text-xl font-bold mb-2">AI is analyzing your claim...</h2>
                                <p className="text-muted-foreground mb-6">This usually takes a few seconds</p>
                                <div className="max-w-sm mx-auto space-y-3">
                                    {[
                                        { label: 'Verifying rental details', delay: 0 },
                                        { label: 'Analyzing evidence provided', delay: 1 },
                                        { label: 'Cross-referencing item condition', delay: 2 },
                                        { label: 'Computing damage assessment', delay: 3 },
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-3 text-sm animate-fade-in-up" style={{ animationDelay: `${item.delay * 0.8}s` }}>
                                            <Loader2 className="h-4 w-4 text-primary animate-spin" style={{ animationDelay: `${item.delay * 0.3}s` }} />
                                            <span className="text-muted-foreground">{item.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Result Step */}
                    {step === 'result' && (
                        <Card className="shadow-xl border-0 rounded-2xl animate-fade-in-scale">
                            <CardContent className="p-8">
                                {result === 'approved' ? (
                                    <div className="text-center space-y-6">
                                        <div className="relative w-20 h-20 mx-auto">
                                            <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping" style={{ animationDuration: '2s' }} />
                                            <div className="relative w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
                                                <CheckCircle className="h-10 w-10 text-primary" />
                                            </div>
                                        </div>
                                        <div>
                                            <h2 className="text-2xl font-bold text-primary mb-2">Claim Approved!</h2>
                                            <p className="text-muted-foreground">Our AI has verified your claim and approved the compensation.</p>
                                        </div>

                                        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-5 text-left max-w-sm mx-auto space-y-3">
                                            <h4 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">Compensation Details</h4>
                                            <div className="flex justify-between text-sm">
                                                <span>Security Deposit</span>
                                                <span className="font-bold">₹2,500</span>
                                            </div>
                                            <div className="flex justify-between text-sm">
                                                <span>Status</span>
                                                <span className="text-primary font-bold">Transferred to Lender</span>
                                            </div>
                                            <div className="flex justify-between text-sm border-t pt-2">
                                                <span>Claim ID</span>
                                                <span className="font-mono text-xs">CLM-{Date.now().toString().slice(-6)}</span>
                                            </div>
                                        </div>

                                        <div className="bg-amber-50 border border-amber-200/50 rounded-xl p-4 text-sm text-amber-800 text-left">
                                            <p className="font-semibold mb-1">💰 Wallet Updated</p>
                                            <p>The security deposit of ₹2,500 has been transferred from the renter&apos;s wallet to your wallet. The held amount has been released.</p>
                                        </div>

                                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                            <Button asChild variant="hygglo">
                                                <a href="/wallet">View Wallet</a>
                                            </Button>
                                            <Button variant="outline" onClick={() => { setStep('form'); setResult(null); setForm({ rentalId: '', issueType: '', description: '', hasPhotos: false, hasFir: false }); }}>
                                                File Another Claim
                                            </Button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="text-center space-y-6">
                                        <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto">
                                            <XCircle className="h-10 w-10 text-red-500" />
                                        </div>
                                        <div>
                                            <h2 className="text-2xl font-bold text-red-600 mb-2">Insufficient Evidence</h2>
                                            <p className="text-muted-foreground">Our AI needs more evidence to approve this claim.</p>
                                        </div>

                                        <div className="bg-red-50 border border-red-200/50 rounded-xl p-4 text-sm text-red-800 text-left">
                                            <p className="font-semibold mb-2">To improve your claim:</p>
                                            <ul className="space-y-1 list-disc list-inside">
                                                <li>Provide detailed photos or video evidence of damage</li>
                                                <li>Include a police FIR for theft claims</li>
                                                <li>Add a more detailed description (at least 20 characters)</li>
                                                <li>Include timestamps and specific details</li>
                                            </ul>
                                        </div>

                                        <div className="bg-muted/50 rounded-xl p-4 text-sm text-left">
                                            <p className="font-semibold mb-1">🔒 Security Deposit Status</p>
                                            <p className="text-muted-foreground">The deposit remains held. You can resubmit with more evidence or contact our support team for manual review.</p>
                                        </div>

                                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                            <Button variant="coral" onClick={() => { setStep('form'); setResult(null); }}>
                                                Resubmit with More Evidence
                                            </Button>
                                            <Button asChild variant="outline">
                                                <a href="/wallet">Back to Wallet</a>
                                            </Button>
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    )}
                </section>
            </main>
            <Footer />
        </div>
    );
}
