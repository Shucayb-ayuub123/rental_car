import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import React from 'react'
import './globals.css'
import { Inter } from "next/font/google"
import { Weight } from 'lucide-react'

const inter = Inter({
  subsets: ["latin"],
  weight: "400",
});

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html>
      <body className={inter.className}>

        <div>
          <Navbar />
          {children}
          <Footer />
          </div>

      </body>
    </html>
  )
}

export default layout