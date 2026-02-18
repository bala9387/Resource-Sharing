"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Home, Search, Sparkles, Star, Send, MessageSquare } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useState, useEffect } from "react";

export default function BookingSuccessPage() {
    const [showReview, setShowReview] = useState(false);
    const [reviewSubmitted, setReviewSubmitted] = useState(false);
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [reviewText, setReviewText] = useState("");
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        const stored = localStorage.getItem("sharehub_current_user");
        if (stored) {
            try { setUser(JSON.parse(stored)); } catch { /* */ }
        }
    }, []);

    const handleSubmitReview = () => {
        if (rating === 0) return;

        const review = {
            id: `rev_${Date.now()}`,
            reviewerName: user ? `${user.firstName} ${user.lastName || ""}`.trim() : "Anonymous",
            reviewerEmail: user?.email || "",
            sellerName: "Priya S.",
            rating,
            text: reviewText,
            date: new Date().toISOString(),
        };

        const reviews = JSON.parse(localStorage.getItem("sharehub_reviews") || "[]");
        reviews.push(review);
        localStorage.setItem("sharehub_reviews", JSON.stringify(reviews));

        setReviewSubmitted(true);
    };

    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1 flex items-center justify-center py-12 px-4 relative overflow-hidden">
                {/* Celebration decorations */}
                <div className="absolute top-10 left-1/4 w-4 h-4 bg-primary/40 rounded-full animate-float" />
                <div className="absolute top-20 right-1/3 w-3 h-3 bg-secondary/40 rounded-full animate-float" style={{ animationDelay: '0.5s' }} />
                <div className="absolute bottom-20 left-1/3 w-5 h-5 bg-amber-400/40 rounded-full animate-float" style={{ animationDelay: '1s' }} />
                <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-purple-400/40 rounded-full animate-float" style={{ animationDelay: '1.5s' }} />
                <div className="absolute bottom-1/3 left-1/4 w-4 h-4 bg-primary/30 rounded-full animate-float" style={{ animationDelay: '2s' }} />

                <div className="text-center space-y-6 max-w-md w-full animate-fade-in-scale">
                    {/* Animated check icon */}
                    <div className="relative mx-auto w-24 h-24">
                        <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping" style={{ animationDuration: '2s' }} />
                        <div className="relative w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center">
                            <CheckCircle className="h-16 w-16 text-primary animate-bounce-gentle" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold animate-fade-in-up">Request Sent!</h1>
                        <p className="text-lg text-muted-foreground animate-fade-in-up stagger-1">
                            Your request has been sent to the owner. They usually respond within 1 hour.
                        </p>
                    </div>

                    <div className="bg-accent p-5 rounded-2xl text-left animate-fade-in-up stagger-2 hover:shadow-md transition-shadow duration-300">
                        <h3 className="font-semibold mb-3 flex items-center gap-2">
                            <Sparkles className="h-4 w-4 text-primary" />
                            What happens next?
                        </h3>
                        <ol className="space-y-3 text-sm text-muted-foreground">
                            <li className="flex items-start gap-3">
                                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary text-xs font-bold flex items-center justify-center">1</span>
                                Owner reviews and accepts your request
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary text-xs font-bold flex items-center justify-center">2</span>
                                Payment is processed securely
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary text-xs font-bold flex items-center justify-center">3</span>
                                Arrange pickup or delivery via chat
                            </li>
                        </ol>
                    </div>

                    {/* Review Section */}
                    {!showReview && !reviewSubmitted && (
                        <div className="animate-fade-in-up stagger-3">
                            <Button
                                variant="outline"
                                className="w-full gap-2 rounded-xl h-12 border-amber-300 hover:bg-amber-50 text-amber-700 hover:text-amber-800"
                                onClick={() => setShowReview(true)}
                            >
                                <Star className="h-4 w-4" />
                                Rate & Review the Seller
                            </Button>
                        </div>
                    )}

                    {showReview && !reviewSubmitted && (
                        <Card className="text-left border-0 shadow-xl rounded-2xl animate-fade-in-scale">
                            <CardContent className="p-5 space-y-4">
                                <h3 className="font-semibold flex items-center gap-2 text-sm">
                                    <MessageSquare className="h-4 w-4 text-primary" />
                                    Rate your experience with <span className="text-primary">Priya S.</span>
                                </h3>

                                {/* Star Rating */}
                                <div className="flex items-center gap-1 justify-center py-2">
                                    {[1, 2, 3, 4, 5].map(star => (
                                        <button
                                            key={star}
                                            type="button"
                                            onClick={() => setRating(star)}
                                            onMouseEnter={() => setHoverRating(star)}
                                            onMouseLeave={() => setHoverRating(0)}
                                            className="p-1 transition-transform duration-200 hover:scale-125"
                                        >
                                            <Star
                                                className={`h-8 w-8 transition-colors duration-200 ${star <= (hoverRating || rating)
                                                        ? 'text-amber-400 fill-amber-400'
                                                        : 'text-gray-300'
                                                    }`}
                                            />
                                        </button>
                                    ))}
                                </div>
                                <p className="text-xs text-center text-muted-foreground">
                                    {rating === 0 ? "Tap a star to rate" :
                                        rating === 1 ? "Poor" :
                                            rating === 2 ? "Fair" :
                                                rating === 3 ? "Good" :
                                                    rating === 4 ? "Very Good" : "Excellent!"}
                                </p>

                                {/* Review Text */}
                                <textarea
                                    placeholder="Share your experience with the seller... (optional)"
                                    value={reviewText}
                                    onChange={e => setReviewText(e.target.value)}
                                    className="w-full p-3 rounded-xl border border-border focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm min-h-[80px] resize-none"
                                />

                                <div className="flex gap-2">
                                    <Button
                                        variant="coral"
                                        className="flex-1 gap-1.5"
                                        disabled={rating === 0}
                                        onClick={handleSubmitReview}
                                    >
                                        <Send className="h-3.5 w-3.5" />
                                        Submit Review
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        className="text-muted-foreground"
                                        onClick={() => setShowReview(false)}
                                    >
                                        Skip
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {reviewSubmitted && (
                        <div className="bg-green-50 border border-green-200 rounded-2xl p-5 animate-fade-in-scale">
                            <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
                            <p className="font-semibold text-green-700">Review Submitted!</p>
                            <p className="text-sm text-green-600 mt-1">Thank you for your feedback. It helps the community!</p>
                        </div>
                    )}

                    <div className="flex flex-col space-y-3 animate-fade-in-up stagger-3">
                        <Button asChild size="lg" variant="hygglo" className="group">
                            <Link href="/">
                                <Home className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                                Back to Home
                            </Link>
                        </Button>
                        <Button asChild variant="ghost" className="group">
                            <Link href="/search">
                                <Search className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                                Browse more items
                            </Link>
                        </Button>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
