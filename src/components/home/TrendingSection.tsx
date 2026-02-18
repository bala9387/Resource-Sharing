"use client";

import Link from "next/link";
import { ItemCard, ItemCardProps } from "@/components/shared/ItemCard";
import type { ActiveTab } from "@/app/page";

interface TrendingItem extends ItemCardProps {
    category?: string;
}

const allItems: TrendingItem[] = [
    // ===== RENT items (each category has 3+) =====
    // Furniture
    { id: 1, title: "Kärcher Pressure Washer", price: 500, image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?auto=format&fit=crop&q=80&w=600&h=400", location: "Koramangala, Bangalore", rating: 4.9, reviews: 120, type: 'rent', category: 'Tools & DIY' },
    { id: 4, title: "Electric Bike", price: 800, image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&q=80&w=600&h=400", location: "Andheri, Mumbai", rating: 4.7, reviews: 15, type: 'rent', category: 'Transport' },
    { id: 5, title: "DJ Controller Pioneer", price: 1500, image: "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?auto=format&fit=crop&q=80&w=600&h=400", location: "Connaught Place, Delhi", rating: 4.9, reviews: 30, type: 'rent', category: 'Music' },
    { id: 12, title: "Camping Tent 4-Person", price: 600, image: "https://images.unsplash.com/photo-1478827536114-da961b7f86d2?auto=format&fit=crop&q=80&w=600&h=400", location: "Indiranagar, Bangalore", rating: 4.5, reviews: 22, type: 'rent', category: 'Outdoor' },
    { id: 13, title: "Bosch Hammer Drill", price: 350, image: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&q=80&w=600&h=400", location: "T Nagar, Chennai", rating: 4.8, reviews: 89, type: 'rent', category: 'Tools & DIY' },
    { id: 14, title: "Projector Epson HD", price: 1200, image: "https://images.unsplash.com/photo-1626379953822-baec19c3accd?auto=format&fit=crop&q=80&w=600&h=400", location: "Bandra, Mumbai", rating: 4.6, reviews: 33, type: 'rent', category: 'Electronics' },
    { id: 15, title: "Paddle Board", price: 900, image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=600&h=400", location: "Calangute, Goa", rating: 4.8, reviews: 27, type: 'rent', category: 'Sports' },
    { id: 16, title: "DSLR Camera Canon", price: 700, image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&q=80&w=600&h=400", location: "Jubilee Hills, Hyderabad", rating: 4.4, reviews: 56, type: 'rent', category: 'Photography' },
    // Extra rent items for coverage
    { id: 48, title: "Sofa Set (3-Seater)", price: 400, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=600&h=400", location: "Whitefield, Bangalore", rating: 4.6, reviews: 18, type: 'rent', category: 'Furniture' },
    { id: 49, title: "Dining Table Set", price: 350, image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&q=80&w=600&h=400", location: "Bandra, Mumbai", rating: 4.3, reviews: 11, type: 'rent', category: 'Furniture' },
    { id: 50, title: "King Size Bed Frame", price: 450, image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=600&h=400", location: "Andheri, Mumbai", rating: 4.7, reviews: 9, type: 'rent', category: 'Furniture' },
    { id: 51, title: "Portable Speaker JBL", price: 300, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=600&h=400", location: "Electronic City, Bangalore", rating: 4.8, reviews: 44, type: 'rent', category: 'Electronics' },
    { id: 52, title: "MacBook Pro 14\"", price: 2000, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=600&h=400", location: "HSR Layout, Bangalore", rating: 4.9, reviews: 7, type: 'rent', category: 'Electronics' },
    { id: 53, title: "Angle Grinder", price: 200, image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=600&h=400", location: "Sector 62, Noida", rating: 4.5, reviews: 16, type: 'rent', category: 'Tools & DIY' },
    { id: 54, title: "Scooter (Activa)", price: 600, image: "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&q=80&w=600&h=400", location: "Koramangala, Bangalore", rating: 4.4, reviews: 31, type: 'rent', category: 'Transport' },
    { id: 55, title: "Car (Swift Dzire)", price: 1800, image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0abb?auto=format&fit=crop&q=80&w=600&h=400", location: "MG Road, Pune", rating: 4.6, reviews: 22, type: 'rent', category: 'Transport' },
    { id: 56, title: "GoPro Hero 11", price: 500, image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=600&h=400", location: "Indiranagar, Bangalore", rating: 4.8, reviews: 35, type: 'rent', category: 'Photography' },
    { id: 57, title: "Studio Light Kit", price: 800, image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=600&h=400", location: "Film City, Mumbai", rating: 4.7, reviews: 19, type: 'rent', category: 'Photography' },
    { id: 58, title: "Kayak (2-Person)", price: 1200, image: "https://images.unsplash.com/photo-1472745942893-4b9f730c7668?auto=format&fit=crop&q=80&w=600&h=400", location: "Rishikesh, Uttarakhand", rating: 4.9, reviews: 14, type: 'rent', category: 'Outdoor' },
    { id: 59, title: "Trekking Backpack 60L", price: 250, image: "https://images.unsplash.com/photo-1622260614153-03223fb72052?auto=format&fit=crop&q=80&w=600&h=400", location: "Manali, HP", rating: 4.6, reviews: 28, type: 'rent', category: 'Outdoor' },
    { id: 60, title: "Stand Mixer (KitchenAid)", price: 400, image: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&q=80&w=600&h=400", location: "Gurgaon, Haryana", rating: 4.8, reviews: 13, type: 'rent', category: 'Kitchen' },
    { id: 61, title: "Oven (Convection)", price: 350, image: "https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&q=80&w=600&h=400", location: "Anna Nagar, Chennai", rating: 4.5, reviews: 10, type: 'rent', category: 'Kitchen' },
    { id: 62, title: "BBQ Grill Set", price: 500, image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=600&h=400", location: "Jayanagar, Bangalore", rating: 4.7, reviews: 21, type: 'rent', category: 'Kitchen' },
    { id: 63, title: "Football Kit (Adidas)", price: 200, image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&q=80&w=600&h=400", location: "Salt Lake, Kolkata", rating: 4.4, reviews: 15, type: 'rent', category: 'Sports' },
    { id: 64, title: "Table Tennis Set", price: 150, image: "https://images.unsplash.com/photo-1534158914592-062992fbe900?auto=format&fit=crop&q=80&w=600&h=400", location: "Dwarka, Delhi", rating: 4.6, reviews: 9, type: 'rent', category: 'Sports' },
    { id: 65, title: "Electric Guitar (Fender)", price: 800, image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&q=80&w=600&h=400", location: "Koramangala, Bangalore", rating: 4.9, reviews: 26, type: 'rent', category: 'Music' },
    { id: 66, title: "Drum Kit (Roland)", price: 1000, image: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?auto=format&fit=crop&q=80&w=600&h=400", location: "Powai, Mumbai", rating: 4.7, reviews: 17, type: 'rent', category: 'Music' },
    { id: 67, title: "PS5 Console", price: 800, image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&q=80&w=600&h=400", location: "Whitefield, Bangalore", rating: 4.9, reviews: 42, type: 'rent', category: 'Gaming' },
    { id: 68, title: "Nintendo Switch", price: 500, image: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?auto=format&fit=crop&q=80&w=600&h=400", location: "Connaught Place, Delhi", rating: 4.8, reviews: 33, type: 'rent', category: 'Gaming' },
    { id: 69, title: "VR Headset (Meta Quest)", price: 700, image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&q=80&w=600&h=400", location: "HSR Layout, Bangalore", rating: 4.7, reviews: 19, type: 'rent', category: 'Gaming' },

    // ===== BUY items (each category has 3+) =====
    { id: 2, title: "Sony A7III Camera Kit", price: 85000, image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=600&h=400", location: "HSR Layout, Bangalore", rating: 5.0, reviews: 42, type: 'buy', category: 'Photography' },
    { id: 6, title: "Standing Desk - Ergonomic", price: 12000, image: "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&q=80&w=600&h=400", location: "Powai, Mumbai", rating: 4.6, reviews: 18, type: 'buy', category: 'Furniture' },
    { id: 8, title: "Kids Bicycle (Age 5-8)", price: 3500, image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=600&h=400", location: "Dwarka, Delhi", rating: 4.2, reviews: 12, type: 'buy', category: 'Transport' },
    { id: 17, title: "iPhone 14 Pro (128GB)", price: 65000, image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&q=80&w=600&h=400", location: "MG Road, Bangalore", rating: 4.9, reviews: 8, type: 'buy', category: 'Electronics' },
    { id: 18, title: "Bookshelf Teak Wood", price: 8500, image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=600&h=400", location: "Anna Nagar, Chennai", rating: 4.7, reviews: 14, type: 'buy', category: 'Furniture' },
    { id: 19, title: "Gaming Monitor 27\"", price: 22000, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=600&h=400", location: "Sector 62, Noida", rating: 4.8, reviews: 25, type: 'buy', category: 'Electronics' },
    { id: 20, title: "Electric Scooter Ola S1", price: 45000, image: "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&q=80&w=600&h=400", location: "Whitefield, Bangalore", rating: 4.5, reviews: 37, type: 'buy', category: 'Transport' },
    { id: 21, title: "Coffee Machine Breville", price: 15000, image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=600&h=400", location: "Gurgaon, Haryana", rating: 4.6, reviews: 20, type: 'buy', category: 'Kitchen' },
    // Extra buy items
    { id: 70, title: "L-Shape Sofa (Grey)", price: 28000, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=600&h=400", location: "Koramangala, Bangalore", rating: 4.8, reviews: 9, type: 'buy', category: 'Furniture' },
    { id: 71, title: "Cordless Drill Kit", price: 5500, image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=600&h=400", location: "JP Nagar, Bangalore", rating: 4.5, reviews: 14, type: 'buy', category: 'Tools & DIY' },
    { id: 72, title: "Toolbox Complete Set", price: 3200, image: "https://images.unsplash.com/photo-1581166397057-235af2b3c6dd?auto=format&fit=crop&q=80&w=600&h=400", location: "Hitech City, Hyderabad", rating: 4.6, reviews: 11, type: 'buy', category: 'Tools & DIY' },
    { id: 73, title: "Power Saw (Bosch)", price: 8000, image: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&q=80&w=600&h=400", location: "T Nagar, Chennai", rating: 4.4, reviews: 7, type: 'buy', category: 'Tools & DIY' },
    { id: 74, title: "Hero Splendor Plus", price: 35000, image: "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&q=80&w=600&h=400", location: "Andheri, Mumbai", rating: 4.3, reviews: 22, type: 'buy', category: 'Transport' },
    { id: 75, title: "Canon EOS 200D DSLR", price: 32000, image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&q=80&w=600&h=400", location: "Indiranagar, Bangalore", rating: 4.7, reviews: 19, type: 'buy', category: 'Photography' },
    { id: 76, title: "Tripod (Manfrotto)", price: 4500, image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=600&h=400", location: "Film City, Mumbai", rating: 4.6, reviews: 13, type: 'buy', category: 'Photography' },
    { id: 77, title: "Camping Hammock", price: 2500, image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=600&h=400", location: "Manali, HP", rating: 4.8, reviews: 16, type: 'buy', category: 'Outdoor' },
    { id: 78, title: "Trekking Shoes (Quechua)", price: 3800, image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=600&h=400", location: "Rishikesh, Uttarakhand", rating: 4.5, reviews: 29, type: 'buy', category: 'Outdoor' },
    { id: 79, title: "Binoculars (Nikon)", price: 6000, image: "https://images.unsplash.com/photo-1478827536114-da961b7f86d2?auto=format&fit=crop&q=80&w=600&h=400", location: "Munnar, Kerala", rating: 4.7, reviews: 10, type: 'buy', category: 'Outdoor' },
    { id: 80, title: "Microwave Samsung", price: 8500, image: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&q=80&w=600&h=400", location: "Salt Lake, Kolkata", rating: 4.4, reviews: 15, type: 'buy', category: 'Kitchen' },
    { id: 81, title: "Air Fryer (Philips)", price: 6500, image: "https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&q=80&w=600&h=400", location: "Powai, Mumbai", rating: 4.8, reviews: 33, type: 'buy', category: 'Kitchen' },
    { id: 82, title: "Treadmill (PowerMax)", price: 25000, image: "https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&q=80&w=600&h=400", location: "Gurgaon, Haryana", rating: 4.6, reviews: 12, type: 'buy', category: 'Sports' },
    { id: 83, title: "Dumbbells Set 20kg", price: 4500, image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600&h=400", location: "Sector 18, Noida", rating: 4.7, reviews: 18, type: 'buy', category: 'Sports' },
    { id: 84, title: "Tennis Racket (Wilson)", price: 3500, image: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&q=80&w=600&h=400", location: "Aundh, Pune", rating: 4.5, reviews: 8, type: 'buy', category: 'Sports' },
    { id: 85, title: "Acoustic Guitar (Yamaha)", price: 7500, image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&q=80&w=600&h=400", location: "Indiranagar, Bangalore", rating: 4.9, reviews: 27, type: 'buy', category: 'Music' },
    { id: 86, title: "Digital Piano (Casio)", price: 18000, image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&q=80&w=600&h=400", location: "Bandra, Mumbai", rating: 4.7, reviews: 15, type: 'buy', category: 'Music' },
    { id: 87, title: "Ukulele (Mahalo)", price: 2000, image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&q=80&w=600&h=400", location: "Velachery, Chennai", rating: 4.6, reviews: 11, type: 'buy', category: 'Music' },
    { id: 88, title: "Gaming Chair (Secretlab)", price: 28000, image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&q=80&w=600&h=400", location: "HSR Layout, Bangalore", rating: 4.8, reviews: 35, type: 'buy', category: 'Gaming' },
    { id: 89, title: "Xbox Series X", price: 42000, image: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?auto=format&fit=crop&q=80&w=600&h=400", location: "Connaught Place, Delhi", rating: 4.9, reviews: 28, type: 'buy', category: 'Gaming' },
    { id: 90, title: "Gaming Keyboard RGB", price: 5500, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=600&h=400", location: "Electronic City, Bangalore", rating: 4.6, reviews: 19, type: 'buy', category: 'Gaming' },
    { id: 91, title: "Bluetooth Headphones", price: 4500, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600&h=400", location: "MG Road, Pune", rating: 4.7, reviews: 40, type: 'buy', category: 'Electronics' },

    // ===== FREE items (each category has 3+) =====
    { id: 3, title: "Moving Boxes (10x)", price: 0, image: "https://images.unsplash.com/photo-1600518464441-9154a4dea21e?auto=format&fit=crop&q=80&w=600&h=400", location: "Marathahalli, Bangalore", rating: 4.8, reviews: 89, type: 'free' },
    { id: 7, title: "Old Books Collection", price: 0, image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&q=80&w=600&h=400", location: "Saket, Delhi", rating: 4.5, reviews: 5, type: 'free' },
    { id: 22, title: "Baby Clothes (0-6mo)", price: 0, image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80&w=600&h=400", location: "Juhu, Mumbai", rating: 4.9, reviews: 15, type: 'free' },
    { id: 23, title: "Plant Pots (Set of 5)", price: 0, image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&q=80&w=600&h=400", location: "Jayanagar, Bangalore", rating: 4.3, reviews: 8, type: 'free' },
    // Furniture free (3)
    { id: 24, title: "Office Chair - Needs Repair", price: 0, image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&q=80&w=600&h=400", location: "Hitech City, Hyderabad", rating: 4.0, reviews: 3, type: 'free', category: 'Furniture' },
    { id: 33, title: "Old Wooden Bookshelf", price: 0, image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=600&h=400", location: "Koramangala, Bangalore", rating: 4.2, reviews: 7, type: 'free', category: 'Furniture' },
    { id: 34, title: "Study Table (Wooden)", price: 0, image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=600&h=400", location: "Bandra, Mumbai", rating: 4.1, reviews: 4, type: 'free', category: 'Furniture' },
    // Electronics free (3)
    { id: 35, title: "Old Monitor 19\"", price: 0, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=600&h=400", location: "Madhapur, Hyderabad", rating: 3.9, reviews: 2, type: 'free', category: 'Electronics' },
    { id: 36, title: "Wired Keyboard & Mouse", price: 0, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=600&h=400", location: "Whitefield, Bangalore", rating: 4.3, reviews: 6, type: 'free', category: 'Electronics' },
    { id: 92, title: "Old Printer (HP)", price: 0, image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&q=80&w=600&h=400", location: "JP Nagar, Bangalore", rating: 3.8, reviews: 2, type: 'free', category: 'Electronics' },
    // Tools free (3)
    { id: 37, title: "Garden Tools Set", price: 0, image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&q=80&w=600&h=400", location: "JP Nagar, Bangalore", rating: 4.5, reviews: 10, type: 'free', category: 'Tools & DIY' },
    { id: 93, title: "Old Paint Brushes", price: 0, image: "https://images.unsplash.com/photo-1581166397057-235af2b3c6dd?auto=format&fit=crop&q=80&w=600&h=400", location: "Aundh, Pune", rating: 4.0, reviews: 3, type: 'free', category: 'Tools & DIY' },
    { id: 94, title: "Screwdriver Set", price: 0, image: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&q=80&w=600&h=400", location: "Sector 62, Noida", rating: 4.2, reviews: 5, type: 'free', category: 'Tools & DIY' },
    // Transport free (3)
    { id: 38, title: "Old Bicycle (Needs Fix)", price: 0, image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=600&h=400", location: "Andheri, Mumbai", rating: 3.8, reviews: 3, type: 'free', category: 'Transport' },
    { id: 95, title: "Bicycle Helmet", price: 0, image: "https://images.unsplash.com/photo-1557803175-2f3f0b7a9cba?auto=format&fit=crop&q=80&w=600&h=400", location: "MG Road, Pune", rating: 4.1, reviews: 4, type: 'free', category: 'Transport' },
    { id: 96, title: "Car Seat Cover Set", price: 0, image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0abb?auto=format&fit=crop&q=80&w=600&h=400", location: "Velachery, Chennai", rating: 4.0, reviews: 2, type: 'free', category: 'Transport' },
    // Photography free (3)
    { id: 39, title: "Camera Bag (Lowepro)", price: 0, image: "https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?auto=format&fit=crop&q=80&w=600&h=400", location: "HSR Layout, Bangalore", rating: 4.4, reviews: 5, type: 'free', category: 'Photography' },
    { id: 97, title: "SD Cards (32GB x3)", price: 0, image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=600&h=400", location: "Connaught Place, Delhi", rating: 4.3, reviews: 7, type: 'free', category: 'Photography' },
    { id: 98, title: "Old Tripod (Benro)", price: 0, image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=600&h=400", location: "Powai, Mumbai", rating: 4.0, reviews: 3, type: 'free', category: 'Photography' },
    // Outdoor free (3)
    { id: 40, title: "Sleeping Bag (Used)", price: 0, image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=600&h=400", location: "Rishikesh, Uttarakhand", rating: 4.6, reviews: 12, type: 'free', category: 'Outdoor' },
    { id: 99, title: "Old Hiking Poles", price: 0, image: "https://images.unsplash.com/photo-1622260614153-03223fb72052?auto=format&fit=crop&q=80&w=600&h=400", location: "Manali, HP", rating: 4.2, reviews: 5, type: 'free', category: 'Outdoor' },
    { id: 100, title: "Camping Stove (Coleman)", price: 0, image: "https://images.unsplash.com/photo-1478827536114-da961b7f86d2?auto=format&fit=crop&q=80&w=600&h=400", location: "Munnar, Kerala", rating: 4.4, reviews: 6, type: 'free', category: 'Outdoor' },
    // Kitchen free (3)
    { id: 25, title: "Kitchen Utensils Set", price: 0, image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&q=80&w=600&h=400", location: "Salt Lake, Kolkata", rating: 4.7, reviews: 11, type: 'free', category: 'Kitchen' },
    { id: 41, title: "Mixer Grinder (Old)", price: 0, image: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&q=80&w=600&h=400", location: "T Nagar, Chennai", rating: 4.0, reviews: 4, type: 'free', category: 'Kitchen' },
    { id: 101, title: "Glass Jars Set (12)", price: 0, image: "https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&q=80&w=600&h=400", location: "Anna Nagar, Chennai", rating: 4.3, reviews: 8, type: 'free', category: 'Kitchen' },
    // Sports free (3)
    { id: 26, title: "Yoga Mat (Used)", price: 0, image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&q=80&w=600&h=400", location: "Aundh, Pune", rating: 4.4, reviews: 6, type: 'free', category: 'Sports' },
    { id: 42, title: "Cricket Bat & Ball", price: 0, image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=600&h=400", location: "Sector 18, Noida", rating: 4.7, reviews: 8, type: 'free', category: 'Sports' },
    { id: 43, title: "Badminton Rackets (Pair)", price: 0, image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&q=80&w=600&h=400", location: "MG Road, Pune", rating: 4.5, reviews: 6, type: 'free', category: 'Sports' },
    // Music free (3)
    { id: 44, title: "Guitar Strings & Picks", price: 0, image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&q=80&w=600&h=400", location: "Indiranagar, Bangalore", rating: 4.8, reviews: 14, type: 'free', category: 'Music' },
    { id: 45, title: "Harmonica (Hohner)", price: 0, image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&q=80&w=600&h=400", location: "Connaught Place, Delhi", rating: 4.3, reviews: 5, type: 'free', category: 'Music' },
    { id: 102, title: "Music Stand (Folding)", price: 0, image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&q=80&w=600&h=400", location: "Bandra, Mumbai", rating: 4.1, reviews: 3, type: 'free', category: 'Music' },
    // Gaming free (3)
    { id: 27, title: "Board Games Bundle", price: 0, image: "https://images.unsplash.com/photo-1611891487122-207579d67d98?auto=format&fit=crop&q=80&w=600&h=400", location: "Velachery, Chennai", rating: 4.6, reviews: 9, type: 'free', category: 'Gaming' },
    { id: 46, title: "PS4 Games Bundle (5)", price: 0, image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&q=80&w=600&h=400", location: "Powai, Mumbai", rating: 4.9, reviews: 22, type: 'free', category: 'Gaming' },
    { id: 47, title: "Gaming Mouse (Old)", price: 0, image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&q=80&w=600&h=400", location: "Electronic City, Bangalore", rating: 4.1, reviews: 7, type: 'free', category: 'Gaming' },

    // ===== SOFTWARE items =====
    { id: 9, title: "Adobe Creative Cloud (1 Year)", price: 15000, image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=600&h=400", location: "Digital", rating: 5.0, reviews: 10, type: 'buy', category: 'Software' },
    { id: 10, title: "Windows 11 Pro Key", price: 2500, image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=600&h=400", location: "Digital", rating: 4.7, reviews: 145, type: 'buy', category: 'Software' },
    { id: 11, title: "Open Source Video Editor", price: 0, image: "https://images.unsplash.com/photo-1536240478700-b869060f5c79?auto=format&fit=crop&q=80&w=600&h=400", location: "Digital", rating: 4.9, reviews: 50, type: 'free', category: 'Software' },
    { id: 28, title: "Microsoft Office 365 Key", price: 3500, image: "https://images.unsplash.com/photo-1633419461186-7d40a38105ec?auto=format&fit=crop&q=80&w=600&h=400", location: "Digital", rating: 4.8, reviews: 88, type: 'buy', category: 'Software' },
    { id: 29, title: "Linux Distro Pack (USB)", price: 0, image: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&q=80&w=600&h=400", location: "Digital", rating: 4.9, reviews: 34, type: 'free', category: 'Software' },
    { id: 30, title: "VPN Subscription (6 Months)", price: 2000, image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80&w=600&h=400", location: "Digital", rating: 4.5, reviews: 62, type: 'buy', category: 'Software' },
    { id: 31, title: "Open Source Design Kit", price: 0, image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=600&h=400", location: "Digital", rating: 4.7, reviews: 23, type: 'free', category: 'Software' },
    { id: 32, title: "Antivirus License (1 Year)", price: 1500, image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600&h=400", location: "Digital", rating: 4.3, reviews: 41, type: 'buy', category: 'Software' },
];

const sectionTitles: Record<ActiveTab, { title: string; sub: string }> = {
    rent: { title: "Available for rent", sub: "Items your neighbours are lending" },
    buy: { title: "Items for sale", sub: "Pre-loved items at great prices" },
    free: { title: "Free items", sub: "Give & take — zero cost community sharing" },
};

export function TrendingSection({ activeTab }: { activeTab: ActiveTab }) {
    const items = allItems.filter(i => i.type === activeTab);
    const { title, sub } = sectionTitles[activeTab] ?? sectionTitles.rent;

    return (
        <section className="py-10">
            <div className="mb-8 flex items-end justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
                    <p className="mt-1 text-muted-foreground">{sub}</p>
                </div>
                <Link href="/search" className="text-sm font-medium text-primary hover:underline underline-offset-4">
                    View all →
                </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {items.map((item) => (
                    <ItemCard key={item.id} {...item} />
                ))}
            </div>
        </section>
    );
}
