"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { TrendingSection } from "@/components/home/TrendingSection";

export type ActiveTab = 'rent' | 'buy' | 'free' | 'software';

export default function Home() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('rent');

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 page-transition">
        <HeroSection activeTab={activeTab} onTabChange={setActiveTab} />
        <CategoryGrid />
        <TrendingSection activeTab={activeTab} />
      </main>
      <Footer />
    </div>
  );
}
