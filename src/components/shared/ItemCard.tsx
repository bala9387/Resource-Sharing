"use client";

import Link from "next/link";
import { Star, MapPin, Heart, ImageOff } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

export type TransactionType = 'rent' | 'buy' | 'free';

export interface ItemCardProps {
    id: number | string;
    title: string;
    price: string | number;
    image: string;
    location: string;
    rating: number;
    reviews: number;
    type?: TransactionType;
}

export function ItemCard({ id, title, price, image, location, rating, reviews, type = 'rent' }: ItemCardProps) {
    const [imgError, setImgError] = useState(false);

    const typeConfig = {
        rent: { label: null, priceLabel: "/day", badgeClass: "" },
        buy: { label: "For Sale", priceLabel: "", badgeClass: "bg-[#4A90D9] text-white border-transparent" },
        free: { label: "Free", priceLabel: "", badgeClass: "bg-secondary text-white border-transparent" },
    };

    const config = typeConfig[type];

    return (
        <Link href={`/item/${id}`} className="group block h-full">
            <div className="card-hover overflow-hidden rounded-2xl bg-white border border-border/50 h-full flex flex-col relative">
                {/* Wishlist Heart */}
                <button
                    className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:scale-110 shadow-sm"
                    onClick={(e) => { e.preventDefault(); }}
                >
                    <Heart className="h-4 w-4 text-foreground/60 hover:text-secondary hover:fill-secondary transition-colors duration-200" />
                </button>

                {/* Badge */}
                {config.label && (
                    <div className="absolute top-3 left-3 z-10 animate-fade-in-scale">
                        <Badge className={config.badgeClass}>{config.label}</Badge>
                    </div>
                )}

                {/* Image */}
                <div className="relative aspect-[4/3] w-full bg-muted overflow-hidden">
                    {imgError ? (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-muted to-accent text-muted-foreground">
                            <ImageOff className="h-10 w-10 mb-2 opacity-40" />
                            <span className="text-xs opacity-40">Image unavailable</span>
                        </div>
                    ) : (
                        <img
                            src={image}
                            alt={title}
                            className="absolute inset-0 w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                            onError={() => setImgError(true)}
                            loading="lazy"
                        />
                    )}
                    {/* Gradient overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Price badge */}
                    <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-md font-bold text-sm transition-transform duration-300 group-hover:scale-105">
                        {type === 'free' ? (
                            <span className="text-secondary">FREE</span>
                        ) : (
                            <>
                                {typeof price === 'number' ? `₹${price}` : price}
                                {type === 'rent' && <span className="text-xs font-normal text-muted-foreground">/day</span>}
                            </>
                        )}
                    </div>
                </div>

                {/* Content */}
                <div className="p-4 flex-1 flex flex-col">
                    <h3 className="font-semibold text-base line-clamp-1 group-hover:text-primary transition-colors duration-300">{title}</h3>
                    <div className="mt-auto pt-3 flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5" />
                            <span className="truncate">{location}</span>
                        </div>
                        <div className="flex items-center gap-1 text-amber-500">
                            <Star className="h-3.5 w-3.5 fill-current" />
                            <span className="font-medium text-foreground">{rating}</span>
                            <span className="text-muted-foreground/60">({reviews})</span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
}
