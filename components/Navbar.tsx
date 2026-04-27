// components/Navbar.tsx
"use client"
import Link from "next/link";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { usePathname } from "next/navigation";
export default function Navbar() {
  const pathname = usePathname()
  const page = [
    { name: "Home", href: "/" },
    { name: "Car", href: "/page/Cars" },
    { name: "About", href: "/page/About" }
  ]
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-[0_20px_40px_rgba(25,28,30,0.06)]">
      <div className="flex justify-between items-center px-8 h-20 max-w-7xl mx-auto">

        {/* Logo */}
        <div className="text-3xl font-black tracking-tighter text-slate-900 font-headline">
          LUXEDRIVE
        </div>

        {/* Menu */}
        <div className="hidden md:flex items-center gap-8">
          {page.map((link) => {
            return (

            <Link href={link.href} key={link.href} className={`${pathname == link.href ?"text-slate-900 font-bold border-b-2 border-on-tertiary-container py-1" : "" }`}>
            {link.name}
          </Link>
         
            )
          })}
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