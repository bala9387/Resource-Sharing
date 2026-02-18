import Link from "next/link";
import { Facebook, Instagram, Twitter, Recycle } from "lucide-react";

export function Footer() {
    return (
        <footer className="border-t bg-foreground text-white">
            <div className="container px-4 md:px-6 py-12 md:py-16">
                <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-teal-500 flex items-center justify-center">
                                <Recycle className="h-4 w-4 text-white" />
                            </div>
                            <span className="text-lg font-bold tracking-tight">Share<span className="text-primary">Hub</span></span>
                        </div>
                        <p className="text-sm text-white/60 max-w-[200px]">
                            Share more, waste less. Building a community that cares.
                        </p>
                    </div>
                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80">Company</h4>
                        <ul className="space-y-2 text-sm text-white/60">
                            <li><Link href="/about" className="hover:text-white transition-colors">About us</Link></li>
                            <li><Link href="/press" className="hover:text-white transition-colors">Press</Link></li>
                            <li><Link href="/careers" className="hover:text-white transition-colors">Careers</Link></li>
                            <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80">Support</h4>
                        <ul className="space-y-2 text-sm text-white/60">
                            <li><Link href="/help" className="hover:text-white transition-colors">Help Center</Link></li>
                            <li><Link href="/trust" className="hover:text-white transition-colors">Trust & Safety</Link></li>
                            <li><Link href="/insurance" className="hover:text-white transition-colors">Insurance</Link></li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80">Connect</h4>
                        <div className="flex space-x-3">
                            <Link href="#" className="text-white/60 hover:text-white transition-colors bg-white/10 p-2 rounded-full hover:bg-white/20">
                                <Instagram className="h-4 w-4" />
                                <span className="sr-only">Instagram</span>
                            </Link>
                            <Link href="#" className="text-white/60 hover:text-white transition-colors bg-white/10 p-2 rounded-full hover:bg-white/20">
                                <Facebook className="h-4 w-4" />
                                <span className="sr-only">Facebook</span>
                            </Link>
                            <Link href="#" className="text-white/60 hover:text-white transition-colors bg-white/10 p-2 rounded-full hover:bg-white/20">
                                <Twitter className="h-4 w-4" />
                                <span className="sr-only">Twitter</span>
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-white/50">
                    <p>&copy; {new Date().getFullYear()} ShareHub. All rights reserved. Made with ❤️ for the community.</p>
                </div>
            </div>
        </footer>
    );
}
