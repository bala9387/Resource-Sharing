"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Sparkles } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import Image from "next/image";
import type { ActiveTab } from "@/app/page";

const tabs: ActiveTab[] = ["rent", "buy", "free", "software"];

const tabConfig: Record<ActiveTab, { label: string; heading: string; sub: string; placeholder: string }> = {
    rent: { label: "Rent", heading: "Borrow what you need", sub: "Rent items from people nearby. Save money, reduce waste.", placeholder: "What do you want to rent?" },
    buy: { label: "Buy", heading: "Find pre-loved treasures", sub: "Buy quality second-hand items at great prices.", placeholder: "What do you want to buy?" },
    free: { label: "Free", heading: "Get stuff for free", sub: "Rescue items from going to waste. Good for you, great for the planet.", placeholder: "What are you looking for?" },
    software: { label: "Software", heading: "Digital tools & licenses", sub: "Buy or download software. Verified licenses and open source tools.", placeholder: "Search for software..." },
};

interface HeroSectionProps {
    activeTab: ActiveTab;
    onTabChange: (tab: ActiveTab) => void;
}

export function HeroSection({ activeTab, onTabChange }: HeroSectionProps) {
    const [softwareType, setSoftwareType] = useState<'buy' | 'free'>('buy');
    const [query, setQuery] = useState("");
    const router = useRouter();
    const tabsRef = useRef<HTMLDivElement>(null);
    const [sliderStyle, setSliderStyle] = useState<React.CSSProperties>({});

    useEffect(() => {
        const container = tabsRef.current;
        if (!container) return;
        const activeBtn = container.querySelector(`[data-tab="${activeTab}"]`) as HTMLElement | null;
        if (!activeBtn) return;
        setSliderStyle({
            left: activeBtn.offsetLeft,
            width: activeBtn.offsetWidth,
            height: activeBtn.offsetHeight,
        });
    }, [activeTab]);

    const handleSearch = () => {
        const params = new URLSearchParams();
        if (activeTab === 'software') {
            params.set('category', 'Software');
            params.set('type', softwareType);
        } else {
            params.set('type', activeTab);
        }
        if (query) params.set('q', query);
        router.push(`/search?${params.toString()}`);
    };

    const current = tabConfig[activeTab];

    const popularTags = [
        { label: "Furniture", category: "Furniture" },
        { label: "Electronics", category: "Electronics" },
        { label: "Bikes", category: "Transport" },
        { label: "Kitchen", category: "Kitchen" },
        { label: "Tools", category: "Tools & DIY" },
        { label: "Software", category: "Software" },
    ];

    return (
        <section className="relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=1920"
                    alt="Community sharing"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/85 via-primary/75 to-teal-600/85" />
                <div className="absolute top-20 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-float" />
                <div className="absolute bottom-10 right-10 w-96 h-96 bg-secondary/15 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
                <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-white/5 rounded-full blur-2xl animate-float" style={{ animationDelay: '3s' }} />
            </div>

            <div className="relative z-10 flex flex-col items-center justify-center py-24 text-center md:py-32 lg:py-44 px-4">
                <div className="animate-fade-in-down inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-5 py-2.5 rounded-full text-sm font-medium mb-8 hover:bg-white/30 transition-colors duration-300 cursor-default">
                    <Sparkles className="h-4 w-4 animate-bounce-gentle" />
                    Share more, waste less
                </div>

                <h1 key={`h-${activeTab}`} className="animate-fade-in-up text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-white max-w-4xl leading-[1.1]">
                    {current.heading}
                </h1>
                <p key={`p-${activeTab}`} className="animate-fade-in-up stagger-2 mx-auto mt-5 max-w-[600px] text-lg text-white/90 md:text-xl">
                    {current.sub}
                </p>

                {/* Tabs with sliding indicator */}
                <div className="animate-fade-in-up stagger-3 mt-10 relative">
                    <div ref={tabsRef} className="relative flex space-x-1 bg-white/15 p-1.5 rounded-full backdrop-blur-sm w-fit mx-auto">
                        <div
                            className="absolute top-1.5 bg-white rounded-full shadow-lg transition-all duration-500 ease-[cubic-bezier(0.68,-0.55,0.265,1.55)] z-0"
                            style={sliderStyle}
                        />
                        {tabs.map((key) => (
                            <button
                                key={key}
                                data-tab={key}
                                onClick={() => onTabChange(key)}
                                className={cn(
                                    "relative z-10 px-5 py-2.5 rounded-full font-medium text-sm whitespace-nowrap transition-colors duration-300",
                                    activeTab === key ? "text-foreground" : "text-white/90 hover:text-white"
                                )}
                            >
                                {tabConfig[key].label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Software sub-options */}
                {activeTab === 'software' && (
                    <div key="sw-sub" className="animate-fade-in-scale mt-4 flex gap-2 items-center">
                        <span className="text-white/70 text-sm">Looking for:</span>
                        <button
                            onClick={() => setSoftwareType('buy')}
                            className={cn(
                                "px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300",
                                softwareType === 'buy' ? "bg-white text-foreground shadow-md scale-105" : "bg-white/20 text-white hover:bg-white/30"
                            )}
                        >
                            💰 Paid Software
                        </button>
                        <button
                            onClick={() => setSoftwareType('free')}
                            className={cn(
                                "px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300",
                                softwareType === 'free' ? "bg-white text-foreground shadow-md scale-105" : "bg-white/20 text-white hover:bg-white/30"
                            )}
                        >
                            🆓 Free / Open Source
                        </button>
                    </div>
                )}

                {/* Search bar */}
                <div key={`search-${activeTab}`} className="animate-fade-in-up stagger-4 mx-auto mt-8 flex max-w-2xl w-full items-center space-x-2 bg-white p-2 rounded-full shadow-2xl hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.3)] transition-shadow duration-500">
                    <div className="relative flex-1">
                        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder={current.placeholder}
                            className="w-full border-0 shadow-none focus-visible:ring-0 pl-12 text-base py-6 rounded-full"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                        />
                    </div>
                    <Button size="lg" variant="hygglo" className="px-8 animate-pulse-glow" onClick={handleSearch}>
                        Search
                    </Button>
                </div>

                {/* Popular tags */}
                <div className="animate-fade-in-up stagger-5 mt-6 flex flex-wrap justify-center gap-2 text-sm">
                    <span className="text-white/70">Popular:</span>
                    {popularTags.map((tag) => (
                        <button
                            key={tag.label}
                            onClick={() => router.push(`/search?category=${tag.category}`)}
                            className="text-white/90 hover:text-white bg-white/15 px-4 py-1.5 rounded-full hover:bg-white/30 transition-all duration-300 hover:scale-105 active:scale-95"
                        >
                            {tag.label}
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}
