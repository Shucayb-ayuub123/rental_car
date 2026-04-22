// components/Navbar.tsx
import Link from "next/link";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-[0_20px_40px_rgba(25,28,30,0.06)]">
      <div className="flex justify-between items-center px-8 h-20 max-w-7xl mx-auto">
        
        {/* Logo */}
        <div className="text-3xl font-black tracking-tighter text-slate-900 font-headline">
          LUXEDRIVE
        </div>

        {/* Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-slate-900 font-bold border-b-2 border-on-tertiary-container py-1">
            Home
          </Link>
          <Link href="/page/Cars" className="text-slate-500 hover:text-slate-900">
            Cars
          </Link>
          <Link href="/page/About" className="text-slate-500 hover:text-slate-900">
            About
          </Link>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">

          {/* 🔍 Search Input (shadcn) */}
          <div className="hidden lg:flex items-center relative">
           
            <Input
              placeholder="Search models..."
              className="pl-9 w-56 rounded-full"
            />
          </div>

          {/* 🔔 Notification */}
          <span className="material-symbols-outlined text-gray-500 cursor-pointer hover:text-black">
            
          </span>

          {/* 🔘 Button (shadcn) */}
          <Button className="rounded-full px-6">
            Book Now
          </Button>

        </div>
      </div>
    </nav>
  );
}