"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ItemCard, ItemCardProps } from "@/components/shared/ItemCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSearchParams, useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Search, SlidersHorizontal, X } from "lucide-react";

interface SearchItem extends ItemCardProps {
    category: string;
}

const mockItems: SearchItem[] = [
    // ===== Furniture =====
    { id: 48, title: "Sofa Set (3-Seater)", price: 400, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=600", location: "Whitefield, Bangalore", rating: 4.6, reviews: 18, type: 'rent', category: "Furniture" },
    { id: 49, title: "Dining Table Set", price: 350, image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&q=80&w=600", location: "Bandra, Mumbai", rating: 4.3, reviews: 11, type: 'rent', category: "Furniture" },
    { id: 50, title: "King Size Bed Frame", price: 450, image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=600", location: "Andheri, Mumbai", rating: 4.7, reviews: 9, type: 'rent', category: "Furniture" },
    { id: 6, title: "Standing Desk - Ergonomic", price: 12000, image: "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&q=80&w=600", location: "Powai, Mumbai", rating: 4.6, reviews: 18, type: 'buy', category: "Furniture" },
    { id: 18, title: "Bookshelf Teak Wood", price: 8500, image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=600", location: "Anna Nagar, Chennai", rating: 4.7, reviews: 14, type: 'buy', category: "Furniture" },
    { id: 70, title: "L-Shape Sofa (Grey)", price: 28000, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=600", location: "Koramangala, Bangalore", rating: 4.8, reviews: 9, type: 'buy', category: "Furniture" },
    { id: 24, title: "Office Chair - Needs Repair", price: 0, image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&q=80&w=600", location: "Hitech City, Hyderabad", rating: 4.0, reviews: 3, type: 'free', category: "Furniture" },
    { id: 33, title: "Old Wooden Bookshelf", price: 0, image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=600", location: "Koramangala, Bangalore", rating: 4.2, reviews: 7, type: 'free', category: "Furniture" },
    { id: 34, title: "Study Table (Wooden)", price: 0, image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=600", location: "Bandra, Mumbai", rating: 4.1, reviews: 4, type: 'free', category: "Furniture" },

    // ===== Electronics =====
    { id: 14, title: "Projector Epson HD", price: 1200, image: "https://images.unsplash.com/photo-1626379953822-baec19c3accd?auto=format&fit=crop&q=80&w=600", location: "Bandra, Mumbai", rating: 4.6, reviews: 33, type: 'rent', category: "Electronics" },
    { id: 51, title: "Portable Speaker JBL", price: 300, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=600", location: "Electronic City, Bangalore", rating: 4.8, reviews: 44, type: 'rent', category: "Electronics" },
    { id: 52, title: "MacBook Pro 14\"", price: 2000, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=600", location: "HSR Layout, Bangalore", rating: 4.9, reviews: 7, type: 'rent', category: "Electronics" },
    { id: 17, title: "iPhone 14 Pro (128GB)", price: 65000, image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&q=80&w=600", location: "MG Road, Bangalore", rating: 4.9, reviews: 8, type: 'buy', category: "Electronics" },
    { id: 19, title: "Gaming Monitor 27\"", price: 22000, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=600", location: "Sector 62, Noida", rating: 4.8, reviews: 25, type: 'buy', category: "Electronics" },
    { id: 91, title: "Bluetooth Headphones", price: 4500, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600", location: "MG Road, Pune", rating: 4.7, reviews: 40, type: 'buy', category: "Electronics" },
    { id: 35, title: "Old Monitor 19\"", price: 0, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=600", location: "Madhapur, Hyderabad", rating: 3.9, reviews: 2, type: 'free', category: "Electronics" },
    { id: 36, title: "Wired Keyboard & Mouse", price: 0, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=600", location: "Whitefield, Bangalore", rating: 4.3, reviews: 6, type: 'free', category: "Electronics" },
    { id: 92, title: "Old Printer (HP)", price: 0, image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&q=80&w=600", location: "JP Nagar, Bangalore", rating: 3.8, reviews: 2, type: 'free', category: "Electronics" },

    // ===== Tools & DIY =====
    { id: 1, title: "Kärcher Pressure Washer", price: 500, image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?auto=format&fit=crop&q=80&w=600", location: "Koramangala, Bangalore", rating: 4.9, reviews: 120, type: 'rent', category: "Tools & DIY" },
    { id: 13, title: "Bosch Hammer Drill", price: 350, image: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&q=80&w=600", location: "T Nagar, Chennai", rating: 4.8, reviews: 89, type: 'rent', category: "Tools & DIY" },
    { id: 53, title: "Angle Grinder", price: 200, image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=600", location: "Sector 62, Noida", rating: 4.5, reviews: 16, type: 'rent', category: "Tools & DIY" },
    { id: 71, title: "Cordless Drill Kit", price: 5500, image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=600", location: "JP Nagar, Bangalore", rating: 4.5, reviews: 14, type: 'buy', category: "Tools & DIY" },
    { id: 72, title: "Toolbox Complete Set", price: 3200, image: "https://images.unsplash.com/photo-1581166397057-235af2b3c6dd?auto=format&fit=crop&q=80&w=600", location: "Hitech City, Hyderabad", rating: 4.6, reviews: 11, type: 'buy', category: "Tools & DIY" },
    { id: 73, title: "Power Saw (Bosch)", price: 8000, image: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&q=80&w=600", location: "T Nagar, Chennai", rating: 4.4, reviews: 7, type: 'buy', category: "Tools & DIY" },
    { id: 37, title: "Garden Tools Set", price: 0, image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&q=80&w=600", location: "JP Nagar, Bangalore", rating: 4.5, reviews: 10, type: 'free', category: "Tools & DIY" },
    { id: 93, title: "Old Paint Brushes", price: 0, image: "https://images.unsplash.com/photo-1581166397057-235af2b3c6dd?auto=format&fit=crop&q=80&w=600", location: "Aundh, Pune", rating: 4.0, reviews: 3, type: 'free', category: "Tools & DIY" },
    { id: 94, title: "Screwdriver Set", price: 0, image: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&q=80&w=600", location: "Sector 62, Noida", rating: 4.2, reviews: 5, type: 'free', category: "Tools & DIY" },

    // ===== Transport =====
    { id: 4, title: "Electric Bike", price: 800, image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&q=80&w=600", location: "Andheri, Mumbai", rating: 4.7, reviews: 15, type: 'rent', category: "Transport" },
    { id: 54, title: "Scooter (Activa)", price: 600, image: "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&q=80&w=600", location: "Koramangala, Bangalore", rating: 4.4, reviews: 31, type: 'rent', category: "Transport" },
    { id: 55, title: "Car (Swift Dzire)", price: 1800, image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0abb?auto=format&fit=crop&q=80&w=600", location: "MG Road, Pune", rating: 4.6, reviews: 22, type: 'rent', category: "Transport" },
    { id: 8, title: "Kids Bicycle (Age 5-8)", price: 3500, image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=600", location: "Dwarka, Delhi", rating: 4.2, reviews: 12, type: 'buy', category: "Transport" },
    { id: 20, title: "Electric Scooter Ola S1", price: 45000, image: "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&q=80&w=600", location: "Whitefield, Bangalore", rating: 4.5, reviews: 37, type: 'buy', category: "Transport" },
    { id: 74, title: "Hero Splendor Plus", price: 35000, image: "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&q=80&w=600", location: "Andheri, Mumbai", rating: 4.3, reviews: 22, type: 'buy', category: "Transport" },
    { id: 38, title: "Old Bicycle (Needs Fix)", price: 0, image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=600", location: "Andheri, Mumbai", rating: 3.8, reviews: 3, type: 'free', category: "Transport" },
    { id: 95, title: "Bicycle Helmet", price: 0, image: "https://images.unsplash.com/photo-1557803175-2f3f0b7a9cba?auto=format&fit=crop&q=80&w=600", location: "MG Road, Pune", rating: 4.1, reviews: 4, type: 'free', category: "Transport" },
    { id: 96, title: "Car Seat Cover Set", price: 0, image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0abb?auto=format&fit=crop&q=80&w=600", location: "Velachery, Chennai", rating: 4.0, reviews: 2, type: 'free', category: "Transport" },

    // ===== Photography =====
    { id: 16, title: "DSLR Camera Canon", price: 700, image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&q=80&w=600", location: "Jubilee Hills, Hyderabad", rating: 4.4, reviews: 56, type: 'rent', category: "Photography" },
    { id: 56, title: "GoPro Hero 11", price: 500, image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=600", location: "Indiranagar, Bangalore", rating: 4.8, reviews: 35, type: 'rent', category: "Photography" },
    { id: 57, title: "Studio Light Kit", price: 800, image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=600", location: "Film City, Mumbai", rating: 4.7, reviews: 19, type: 'rent', category: "Photography" },
    { id: 2, title: "Sony A7III Camera Kit", price: 85000, image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=600", location: "HSR Layout, Bangalore", rating: 5.0, reviews: 42, type: 'buy', category: "Photography" },
    { id: 75, title: "Canon EOS 200D DSLR", price: 32000, image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&q=80&w=600", location: "Indiranagar, Bangalore", rating: 4.7, reviews: 19, type: 'buy', category: "Photography" },
    { id: 76, title: "Tripod (Manfrotto)", price: 4500, image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=600", location: "Film City, Mumbai", rating: 4.6, reviews: 13, type: 'buy', category: "Photography" },
    { id: 39, title: "Camera Bag (Lowepro)", price: 0, image: "https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?auto=format&fit=crop&q=80&w=600", location: "HSR Layout, Bangalore", rating: 4.4, reviews: 5, type: 'free', category: "Photography" },
    { id: 97, title: "SD Cards (32GB x3)", price: 0, image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=600", location: "Connaught Place, Delhi", rating: 4.3, reviews: 7, type: 'free', category: "Photography" },
    { id: 98, title: "Old Tripod (Benro)", price: 0, image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=600", location: "Powai, Mumbai", rating: 4.0, reviews: 3, type: 'free', category: "Photography" },

    // ===== Outdoor =====
    { id: 12, title: "Camping Tent 4-Person", price: 600, image: "https://images.unsplash.com/photo-1478827536114-da961b7f86d2?auto=format&fit=crop&q=80&w=600", location: "Indiranagar, Bangalore", rating: 4.5, reviews: 22, type: 'rent', category: "Outdoor" },
    { id: 58, title: "Kayak (2-Person)", price: 1200, image: "https://images.unsplash.com/photo-1472745942893-4b9f730c7668?auto=format&fit=crop&q=80&w=600", location: "Rishikesh, Uttarakhand", rating: 4.9, reviews: 14, type: 'rent', category: "Outdoor" },
    { id: 59, title: "Trekking Backpack 60L", price: 250, image: "https://images.unsplash.com/photo-1622260614153-03223fb72052?auto=format&fit=crop&q=80&w=600", location: "Manali, HP", rating: 4.6, reviews: 28, type: 'rent', category: "Outdoor" },
    { id: 77, title: "Camping Hammock", price: 2500, image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=600", location: "Manali, HP", rating: 4.8, reviews: 16, type: 'buy', category: "Outdoor" },
    { id: 78, title: "Trekking Shoes (Quechua)", price: 3800, image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=600", location: "Rishikesh, Uttarakhand", rating: 4.5, reviews: 29, type: 'buy', category: "Outdoor" },
    { id: 79, title: "Binoculars (Nikon)", price: 6000, image: "https://images.unsplash.com/photo-1478827536114-da961b7f86d2?auto=format&fit=crop&q=80&w=600", location: "Munnar, Kerala", rating: 4.7, reviews: 10, type: 'buy', category: "Outdoor" },
    { id: 40, title: "Sleeping Bag (Used)", price: 0, image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=600", location: "Rishikesh, Uttarakhand", rating: 4.6, reviews: 12, type: 'free', category: "Outdoor" },
    { id: 99, title: "Old Hiking Poles", price: 0, image: "https://images.unsplash.com/photo-1622260614153-03223fb72052?auto=format&fit=crop&q=80&w=600", location: "Manali, HP", rating: 4.2, reviews: 5, type: 'free', category: "Outdoor" },
    { id: 100, title: "Camping Stove (Coleman)", price: 0, image: "https://images.unsplash.com/photo-1478827536114-da961b7f86d2?auto=format&fit=crop&q=80&w=600", location: "Munnar, Kerala", rating: 4.4, reviews: 6, type: 'free', category: "Outdoor" },

    // ===== Kitchen =====
    { id: 60, title: "Stand Mixer (KitchenAid)", price: 400, image: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&q=80&w=600", location: "Gurgaon, Haryana", rating: 4.8, reviews: 13, type: 'rent', category: "Kitchen" },
    { id: 61, title: "Oven (Convection)", price: 350, image: "https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&q=80&w=600", location: "Anna Nagar, Chennai", rating: 4.5, reviews: 10, type: 'rent', category: "Kitchen" },
    { id: 62, title: "BBQ Grill Set", price: 500, image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=600", location: "Jayanagar, Bangalore", rating: 4.7, reviews: 21, type: 'rent', category: "Kitchen" },
    { id: 21, title: "Coffee Machine Breville", price: 15000, image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=600", location: "Gurgaon, Haryana", rating: 4.6, reviews: 20, type: 'buy', category: "Kitchen" },
    { id: 80, title: "Microwave Samsung", price: 8500, image: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&q=80&w=600", location: "Salt Lake, Kolkata", rating: 4.4, reviews: 15, type: 'buy', category: "Kitchen" },
    { id: 81, title: "Air Fryer (Philips)", price: 6500, image: "https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&q=80&w=600", location: "Powai, Mumbai", rating: 4.8, reviews: 33, type: 'buy', category: "Kitchen" },
    { id: 25, title: "Kitchen Utensils Set", price: 0, image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&q=80&w=600", location: "Salt Lake, Kolkata", rating: 4.7, reviews: 11, type: 'free', category: "Kitchen" },
    { id: 41, title: "Mixer Grinder (Old)", price: 0, image: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&q=80&w=600", location: "T Nagar, Chennai", rating: 4.0, reviews: 4, type: 'free', category: "Kitchen" },
    { id: 101, title: "Glass Jars Set (12)", price: 0, image: "https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&q=80&w=600", location: "Anna Nagar, Chennai", rating: 4.3, reviews: 8, type: 'free', category: "Kitchen" },

    // ===== Sports =====
    { id: 15, title: "Paddle Board", price: 900, image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=600", location: "Calangute, Goa", rating: 4.8, reviews: 27, type: 'rent', category: "Sports" },
    { id: 63, title: "Football Kit (Adidas)", price: 200, image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&q=80&w=600", location: "Salt Lake, Kolkata", rating: 4.4, reviews: 15, type: 'rent', category: "Sports" },
    { id: 64, title: "Table Tennis Set", price: 150, image: "https://images.unsplash.com/photo-1534158914592-062992fbe900?auto=format&fit=crop&q=80&w=600", location: "Dwarka, Delhi", rating: 4.6, reviews: 9, type: 'rent', category: "Sports" },
    { id: 82, title: "Treadmill (PowerMax)", price: 25000, image: "https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&q=80&w=600", location: "Gurgaon, Haryana", rating: 4.6, reviews: 12, type: 'buy', category: "Sports" },
    { id: 83, title: "Dumbbells Set 20kg", price: 4500, image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600", location: "Sector 18, Noida", rating: 4.7, reviews: 18, type: 'buy', category: "Sports" },
    { id: 84, title: "Tennis Racket (Wilson)", price: 3500, image: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&q=80&w=600", location: "Aundh, Pune", rating: 4.5, reviews: 8, type: 'buy', category: "Sports" },
    { id: 26, title: "Yoga Mat (Used)", price: 0, image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&q=80&w=600", location: "Aundh, Pune", rating: 4.4, reviews: 6, type: 'free', category: "Sports" },
    { id: 42, title: "Cricket Bat & Ball", price: 0, image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=600", location: "Sector 18, Noida", rating: 4.7, reviews: 8, type: 'free', category: "Sports" },
    { id: 43, title: "Badminton Rackets (Pair)", price: 0, image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&q=80&w=600", location: "MG Road, Pune", rating: 4.5, reviews: 6, type: 'free', category: "Sports" },

    // ===== Music =====
    { id: 5, title: "DJ Controller Pioneer", price: 1500, image: "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?auto=format&fit=crop&q=80&w=600", location: "Connaught Place, Delhi", rating: 4.9, reviews: 30, type: 'rent', category: "Music" },
    { id: 65, title: "Electric Guitar (Fender)", price: 800, image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&q=80&w=600", location: "Koramangala, Bangalore", rating: 4.9, reviews: 26, type: 'rent', category: "Music" },
    { id: 66, title: "Drum Kit (Roland)", price: 1000, image: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?auto=format&fit=crop&q=80&w=600", location: "Powai, Mumbai", rating: 4.7, reviews: 17, type: 'rent', category: "Music" },
    { id: 85, title: "Acoustic Guitar (Yamaha)", price: 7500, image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&q=80&w=600", location: "Indiranagar, Bangalore", rating: 4.9, reviews: 27, type: 'buy', category: "Music" },
    { id: 86, title: "Digital Piano (Casio)", price: 18000, image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&q=80&w=600", location: "Bandra, Mumbai", rating: 4.7, reviews: 15, type: 'buy', category: "Music" },
    { id: 87, title: "Ukulele (Mahalo)", price: 2000, image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&q=80&w=600", location: "Velachery, Chennai", rating: 4.6, reviews: 11, type: 'buy', category: "Music" },
    { id: 44, title: "Guitar Strings & Picks", price: 0, image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&q=80&w=600", location: "Indiranagar, Bangalore", rating: 4.8, reviews: 14, type: 'free', category: "Music" },
    { id: 45, title: "Harmonica (Hohner)", price: 0, image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&q=80&w=600", location: "Connaught Place, Delhi", rating: 4.3, reviews: 5, type: 'free', category: "Music" },
    { id: 102, title: "Music Stand (Folding)", price: 0, image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&q=80&w=600", location: "Bandra, Mumbai", rating: 4.1, reviews: 3, type: 'free', category: "Music" },

    // ===== Gaming =====
    { id: 67, title: "PS5 Console", price: 800, image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&q=80&w=600", location: "Whitefield, Bangalore", rating: 4.9, reviews: 42, type: 'rent', category: "Gaming" },
    { id: 68, title: "Nintendo Switch", price: 500, image: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?auto=format&fit=crop&q=80&w=600", location: "Connaught Place, Delhi", rating: 4.8, reviews: 33, type: 'rent', category: "Gaming" },
    { id: 69, title: "VR Headset (Meta Quest)", price: 700, image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&q=80&w=600", location: "HSR Layout, Bangalore", rating: 4.7, reviews: 19, type: 'rent', category: "Gaming" },
    { id: 88, title: "Gaming Chair (Secretlab)", price: 28000, image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&q=80&w=600", location: "HSR Layout, Bangalore", rating: 4.8, reviews: 35, type: 'buy', category: "Gaming" },
    { id: 89, title: "Xbox Series X", price: 42000, image: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?auto=format&fit=crop&q=80&w=600", location: "Connaught Place, Delhi", rating: 4.9, reviews: 28, type: 'buy', category: "Gaming" },
    { id: 90, title: "Gaming Keyboard RGB", price: 5500, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=600", location: "Electronic City, Bangalore", rating: 4.6, reviews: 19, type: 'buy', category: "Gaming" },
    { id: 27, title: "Board Games Bundle", price: 0, image: "https://images.unsplash.com/photo-1611891487122-207579d67d98?auto=format&fit=crop&q=80&w=600", location: "Velachery, Chennai", rating: 4.6, reviews: 9, type: 'free', category: "Gaming" },
    { id: 46, title: "PS4 Games Bundle (5)", price: 0, image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&q=80&w=600", location: "Powai, Mumbai", rating: 4.9, reviews: 22, type: 'free', category: "Gaming" },
    { id: 47, title: "Gaming Mouse (Old)", price: 0, image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&q=80&w=600", location: "Electronic City, Bangalore", rating: 4.1, reviews: 7, type: 'free', category: "Gaming" },

    // ===== Software =====
    { id: 9, title: "Adobe Creative Cloud (1 Year)", price: 15000, image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=600", location: "Digital", rating: 5.0, reviews: 10, type: 'buy', category: "Software" },
    { id: 10, title: "Windows 11 Pro Key", price: 2500, image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=600", location: "Digital", rating: 4.7, reviews: 145, type: 'buy', category: "Software" },
    { id: 28, title: "Microsoft Office 365 Key", price: 3500, image: "https://images.unsplash.com/photo-1633419461186-7d40a38105ec?auto=format&fit=crop&q=80&w=600", location: "Digital", rating: 4.8, reviews: 88, type: 'buy', category: "Software" },
    { id: 30, title: "VPN Subscription (6 Months)", price: 2000, image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80&w=600", location: "Digital", rating: 4.5, reviews: 62, type: 'buy', category: "Software" },
    { id: 32, title: "Antivirus License (1 Year)", price: 1500, image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600", location: "Digital", rating: 4.3, reviews: 41, type: 'buy', category: "Software" },
    { id: 11, title: "Open Source Video Editor", price: 0, image: "https://images.unsplash.com/photo-1536240478700-b869060f5c79?auto=format&fit=crop&q=80&w=600", location: "Digital", rating: 4.9, reviews: 50, type: 'free', category: "Software" },
    { id: 29, title: "Linux Distro Pack (USB)", price: 0, image: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&q=80&w=600", location: "Digital", rating: 4.9, reviews: 34, type: 'free', category: "Software" },
    { id: 31, title: "Open Source Design Kit", price: 0, image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=600", location: "Digital", rating: 4.7, reviews: 23, type: 'free', category: "Software" },
];

const allCategories = ["Furniture", "Electronics", "Tools & DIY", "Transport", "Photography", "Outdoor", "Kitchen", "Sports", "Music", "Gaming", "Software"];

function SearchContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const typeParam = searchParams.get('type');
    const categoryParam = searchParams.get('category');
    const queryParam = searchParams.get('q');

    const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [searchQuery, setSearchQuery] = useState(queryParam || "");

    useEffect(() => {
        if (typeParam) setSelectedTypes([typeParam]);
        if (categoryParam) setSelectedCategories([categoryParam]);
    }, [typeParam, categoryParam]);

    const handleTypeChange = (type: string) => {
        setSelectedTypes(prev =>
            prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
        );
    };

    const handleCategoryChange = (cat: string) => {
        setSelectedCategories(prev => {
            if (cat === "All Categories") return [];
            return prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat];
        });
    };

    const clearFilters = () => {
        setSelectedTypes([]);
        setSelectedCategories([]);
        setSearchQuery("");
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (searchQuery) params.set('q', searchQuery);
        selectedTypes.forEach(t => params.append('type', t));
        selectedCategories.forEach(c => params.append('category', c));
        router.push(`/search?${params.toString()}`);
    };

    const filteredItems = mockItems.filter(item => {
        const matchesType = selectedTypes.length === 0 || selectedTypes.includes(item.type || '');
        const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(item.category);
        const q = searchQuery || queryParam || "";
        const matchesQuery = !q || item.title.toLowerCase().includes(q.toLowerCase());
        return matchesType && matchesCategory && matchesQuery;
    });

    const hasActiveFilters = selectedTypes.length > 0 || selectedCategories.length > 0 || !!searchQuery;

    return (
        <div className="container px-4 md:px-6 py-8 flex-1 page-transition">
            {/* Search Bar */}
            <form onSubmit={handleSearch} className="mb-8 animate-fade-in-down">
                <div className="flex max-w-2xl mx-auto items-center space-x-2 bg-white p-2 rounded-full shadow-lg border border-border/50 hover:shadow-xl transition-shadow duration-300">
                    <div className="relative flex-1">
                        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search items, categories, locations..."
                            className="w-full border-0 shadow-none focus-visible:ring-0 pl-12 text-base py-5 rounded-full"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <Button type="submit" size="lg" variant="hygglo" className="px-6">
                        Search
                    </Button>
                </div>
            </form>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar */}
                <aside className="w-full md:w-72 space-y-5 animate-slide-in-left flex-shrink-0">
                    <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg flex items-center gap-2">
                            <SlidersHorizontal className="h-5 w-5" />
                            Filters
                        </h3>
                        {hasActiveFilters && (
                            <button
                                onClick={clearFilters}
                                className="text-sm text-primary hover:underline flex items-center gap-1 transition-colors"
                            >
                                <X className="h-3.5 w-3.5" />
                                Clear all
                            </button>
                        )}
                    </div>

                    {/* Type Filter */}
                    <div className="bg-white rounded-2xl p-5 border border-border/50 hover:shadow-md transition-shadow duration-300">
                        <h4 className="font-semibold mb-4 text-base uppercase tracking-wider text-muted-foreground">Type</h4>
                        <div className="space-y-3">
                            {[
                                { key: "rent", label: "Rent", color: "bg-primary" },
                                { key: "buy", label: "Buy", color: "bg-[#4A90D9]" },
                                { key: "free", label: "Free", color: "bg-secondary" },
                            ].map(({ key, label, color }) => (
                                <label key={key} className="flex items-center space-x-3 cursor-pointer group p-2.5 rounded-xl hover:bg-accent transition-colors duration-200">
                                    <input
                                        type="checkbox"
                                        className="w-5 h-5 rounded border-border text-primary focus:ring-primary transition-all duration-200 cursor-pointer"
                                        checked={selectedTypes.includes(key)}
                                        onChange={() => handleTypeChange(key)}
                                    />
                                    <span className={`w-3 h-3 rounded-full ${color}`} />
                                    <span className="text-base font-medium capitalize group-hover:text-foreground transition-colors">{label}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Category Filter */}
                    <div className="bg-white rounded-2xl p-5 border border-border/50 hover:shadow-md transition-shadow duration-300">
                        <h4 className="font-semibold mb-4 text-base uppercase tracking-wider text-muted-foreground">Category</h4>
                        <div className="space-y-3 max-h-[400px] overflow-y-auto">
                            {["All Categories", ...allCategories].map((cat) => (
                                <label key={cat} className="flex items-center space-x-3 cursor-pointer group p-2.5 rounded-xl hover:bg-accent transition-colors duration-200">
                                    <input
                                        type="checkbox"
                                        className="w-5 h-5 rounded border-border text-primary focus:ring-primary transition-all duration-200 cursor-pointer"
                                        checked={cat === "All Categories" ? selectedCategories.length === 0 : selectedCategories.includes(cat)}
                                        onChange={() => handleCategoryChange(cat)}
                                    />
                                    <span className="text-base font-medium group-hover:text-foreground transition-colors">{cat}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <div className="flex-1">
                    <div className="flex justify-between items-center mb-6 animate-fade-in-down">
                        <div>
                            <h1 className="text-2xl font-bold">
                                {searchQuery ? `Results for "${searchQuery}"` : queryParam ? `Results for "${queryParam}"` : categoryParam ? `${categoryParam}` : 'All Items'}
                            </h1>
                            <p className="text-muted-foreground text-sm mt-1">{filteredItems.length} items found</p>
                        </div>

                        {hasActiveFilters && (
                            <div className="hidden md:flex gap-2 flex-wrap">
                                {selectedTypes.map(t => (
                                    <Badge key={t} className="bg-primary/10 text-primary border-primary/20 cursor-pointer hover:bg-primary/20 transition-colors capitalize text-sm px-3 py-1" onClick={() => handleTypeChange(t)}>
                                        {t} ×
                                    </Badge>
                                ))}
                                {selectedCategories.map(c => (
                                    <Badge key={c} className="bg-primary/10 text-primary border-primary/20 cursor-pointer hover:bg-primary/20 transition-colors text-sm px-3 py-1" onClick={() => handleCategoryChange(c)}>
                                        {c} ×
                                    </Badge>
                                ))}
                            </div>
                        )}
                    </div>

                    {filteredItems.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredItems.map((item, i) => (
                                <div key={item.id} className={`animate-fade-in-up`} style={{ animationDelay: `${i * 0.08}s` }}>
                                    <ItemCard {...item} />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 animate-fade-in-scale">
                            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                                <Search className="h-8 w-8 text-muted-foreground" />
                            </div>
                            <p className="text-lg text-muted-foreground mb-4">No items found matching your criteria.</p>
                            <Button variant="hygglo" onClick={clearFilters}>Clear filters</Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function SearchPage() {
    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <Suspense fallback={
                <div className="container py-20 text-center">
                    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
                    <p className="text-muted-foreground mt-4">Loading...</p>
                </div>
            }>
                <SearchContent />
            </Suspense>
            <Footer />
        </div>
    );
}
