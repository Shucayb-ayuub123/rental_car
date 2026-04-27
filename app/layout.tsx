import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { ClerkProvider , Show , SignInButton , SignUpButton , UserButton } from '@clerk/nextjs'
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
        <ClerkProvider>
         <header className='flex justify-end items-center p-4 gap-4 h-16'>
             <Show when="signed-out">
              <SignInButton />
              <SignUpButton>
                <button className="bg-purple-700 text-white rounded-full font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 cursor-pointer">
                  Sign Up
                </button>
              </SignUpButton>
            </Show>
            <Show when="signed-in">
              <UserButton />
            </Show>
         </header>
        <div>
          <Navbar />
          {children}
          <Footer />
          </div>
        </ClerkProvider>


      </body>
    </html>
  )
}

export default layout