import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full border-t border-slate-200 dark:border-slate-800 bg-slate-50">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-8 py-12 max-w-7xl mx-auto">
        
        {/* Logo + Description */}
        <div className="space-y-6">
          <div className="font-headline font-black text-slate-900 text-2xl">
            LUXE DRIVE
          </div>
          <p className="text-slate-500 font-body text-sm leading-relaxed">
            The world's most exclusive car rental service. Redefining the journey with unparalleled elegance and power.
          </p>

          <div className="flex gap-4">
            <span className="material-symbols-outlined text-slate-400 cursor-pointer hover:text-on-tertiary-container transition-all">
              public
            </span>
            <span className="material-symbols-outlined text-slate-400 cursor-pointer hover:text-on-tertiary-container transition-all">
              rss_feed
            </span>
            <span className="material-symbols-outlined text-slate-400 cursor-pointer hover:text-on-tertiary-container transition-all">
              share
            </span>
          </div>
        </div>

        {/* Explore */}
        <div>
          <h5 className="font-headline font-bold text-slate-900 mb-6">Explore</h5>
          <ul className="space-y-4">
            <li><Link href="#" className="text-slate-500 hover:text-slate-900 text-sm">Fleet</Link></li>
            <li><Link href="#" className="text-slate-500 hover:text-slate-900 text-sm">Services</Link></li>
            <li><Link href="#" className="text-slate-500 hover:text-slate-900 text-sm">Offers</Link></li>
            <li><Link href="#" className="text-slate-500 hover:text-slate-900 text-sm">Reviews</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h5 className="font-headline font-bold text-slate-900 mb-6">Support</h5>
          <ul className="space-y-4">
            <li><Link href="#" className="text-slate-500 hover:text-slate-900 text-sm">Contact Us</Link></li>
            <li><Link href="#" className="text-slate-500 hover:text-slate-900 text-sm">Privacy Policy</Link></li>
            <li><Link href="#" className="text-slate-500 hover:text-slate-900 text-sm">Terms of Service</Link></li>
            <li><Link href="#" className="text-slate-500 hover:text-slate-900 text-sm">FAQs</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h5 className="font-headline font-bold text-slate-900 mb-6">Newsletter</h5>
          <p className="text-slate-500 text-sm mb-4">
            Subscribe for exclusive fleet access and luxury travel tips.
          </p>

          <div className="relative w-100">
            <input
              type="email"
              placeholder="Your email"
              className="w-xs bg-white py-2 px-4 rounded-tl-lg rounded-bl-lg text-sm focus:ring-2 focus:ring-blue-500 shadow-sm"
            />
            <button className="absolute right-10 rounded-tr-lg rounded-br-lg top-0 bg-blue-600 text-white h-10 w-10">
             
               join
            
            </button>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="max-w-7xl mx-auto px-8 py-8 border-t border-slate-200">
        <p className="text-sm text-slate-500 text-center">
          © 2024 Luxe Drive. All rights reserved.
        </p>
      </div>
    </footer>
  );
}