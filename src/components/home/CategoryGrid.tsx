import Link from "next/link";
import {
    Camera,
    Car,
    Wrench,
    Tent,
    Monitor,
    Music,
    Sofa,
    Bike,
    UtensilsCrossed,
    Gamepad2,
    Code2
} from "lucide-react";

const categories = [
    { name: "Furniture", icon: Sofa, color: "text-primary", bg: "bg-primary/10" },
    { name: "Electronics", icon: Monitor, color: "text-[#4A90D9]", bg: "bg-blue-50" },
    { name: "Tools & DIY", icon: Wrench, color: "text-secondary", bg: "bg-orange-50" },
    { name: "Transport", icon: Car, color: "text-[#8B5CF6]", bg: "bg-purple-50" },
    { name: "Photography", icon: Camera, color: "text-pink-500", bg: "bg-pink-50" },
    { name: "Outdoor", icon: Tent, color: "text-amber-500", bg: "bg-amber-50" },
    { name: "Kitchen", icon: UtensilsCrossed, color: "text-rose-500", bg: "bg-rose-50" },
    { name: "Sports", icon: Bike, color: "text-teal-600", bg: "bg-teal-50" },
    { name: "Music", icon: Music, color: "text-violet-500", bg: "bg-violet-50" },
    { name: "Gaming", icon: Gamepad2, color: "text-indigo-500", bg: "bg-indigo-50" },
    { name: "Software", icon: Code2, color: "text-emerald-600", bg: "bg-emerald-50" },
];

export function CategoryGrid() {
    return (
        <section className="container py-16 px-4 md:px-6">
            <div className="flex items-center justify-between mb-10">
                <div className="animate-fade-in-up">
                    <h2 className="text-2xl font-bold tracking-tight md:text-3xl text-foreground">Browse by Category</h2>
                    <p className="text-muted-foreground mt-1">Find what you need from your community</p>
                </div>
                <Link href="/categories" className="animate-fade-in-up stagger-1 text-primary font-medium hover:underline hidden md:block hover:scale-105 transition-transform duration-300">
                    View all →
                </Link>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8">
                {categories.map((category, index) => (
                    <Link
                        href={`/search?category=${encodeURIComponent(category.name)}`}
                        key={category.name}
                        className={`group animate-fade-in-up stagger-${index + 1}`}
                    >
                        <div className="flex flex-col items-center justify-center p-5 text-center rounded-2xl bg-white border border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-400 hover:-translate-y-2">
                            <div className={`mb-3 flex h-14 w-14 items-center justify-center rounded-2xl ${category.bg} ${category.color} transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-lg`}>
                                <category.icon className="h-7 w-7 transition-transform duration-300 group-hover:scale-110" />
                            </div>
                            <span className="text-sm font-medium leading-none text-foreground/80 group-hover:text-primary transition-colors duration-300">
                                {category.name}
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}
