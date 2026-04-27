import React from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Inter } from "next/font/google"
import { Weight } from 'lucide-react'
import Link from 'next/link'
import { Card } from '@/components/ui/card'
const inter = Inter({
  subsets: ["latin"],
  weight: "700",
});
const page = () => {
  return (
    <div className='pt-20'>
      {/* Hero section */}

      <div className='flex justify-center items-center w-full h-150 bg-gray-50 px-30 py-30  gap-8'>
        <div className='w-1/2 space-y-4'>
          <h1 className={`text-7xl font-bold ${inter.className}`}>Find Your <br /> <span className={`text-purple-600   ${inter.className}`}>Perfect Ride</span></h1>
          <p className='text-gray-500'>
            Lorem ipsum dolor sit amet <br /> consectetur adipisicing elit. <br /> Repudiandae ut quidem fugiat <br />
            harum veritatis autem aspernatur cupiditate
          </p>
          <Button className={"rounded-2xl shadow-xl"}>Explore Cars</Button>

        </div>

        <div className='w-1/2 flex justify-center   items-center'>
          <Image
            src="/TOYOTA.jpg"
            width={900}
            height={900}
            alt="BMW car"
            className='shadow-lg shadow-gray-300'
          />
        </div>
      </div>

      {/* Latest Cars */}

      <div className='bg-gray-100 h-170 pt-20'>
        {/* Heading */}

        <div className='flex justify-between items-center mx-30'>
          <div className='space-y-2'>
            <h1 className='text-black font-bold text-5xl'>Latest-Cars</h1>
            <p className='text-gray-500'>Hand picked luxury for discerning drivers</p>
          </div>

          <Link href="#" className='text-purple-500'>View all Cars ➡</Link>
        </div>
        {/* Cards */}
        <div className='mx-30 grid grid-cols-3 mt-10'>
          <div className='w-xs'>
            <div className='flex justify-center w-full  bg-gray-200 p-10'>
              <Image src={"/BMW.jpg"} alt='mmm' width={300} height={400} />
            </div>

            <div className='bg-white h-50 p-2'>
              <div className='flex p-2 justify-between'>
                <div className='flex flex-col'>

                  <h1 className='font-bold text-xl'>TOYOTA</h1>
                  <p className='text-gray-500'>Electric</p>
                </div>

                <span>
                  <h1 className='text-purple-400 text-xl font-bold'>$99</h1><p className='text-gray-500'>/day</p>
                </span>


              </div>

              <div className='w-full flex justify-center mt-10'>
                <Button variant={"outline"} className={"font-semibold"}>Rent Now</Button>

              </div>


            </div>
          </div>
          <div className='w-xs'>
            <div className='flex justify-center w-full  bg-gray-200 p-10'>
              <Image src={"/BMW.jpg"} alt='mmm' width={300} height={400} />
            </div>

            <div className='bg-white h-50 p-2'>
              <div className='flex p-2 justify-between'>
                <div className='flex flex-col'>

                  <h1 className='font-bold text-xl'>TOYOTA</h1>
                  <p className='text-gray-500'>Electric</p>
                </div>

                <span>
                  <h1 className='text-purple-400 text-xl font-bold'>$99</h1><p className='text-gray-500'>/day</p>
                </span>


              </div>

              <div className='w-full flex justify-center mt-10'>
                <Button variant={"outline"} className={"font-semibold"}>Rent Now</Button>

              </div>


            </div>
          </div>
          <div className='w-xs'>
            <div className='flex justify-center w-full  bg-gray-200 p-10'>
              <Image src={"/BMW.jpg"} alt='mmm' width={300} height={400} />
            </div>

            <div className='bg-white h-50 p-2'>
              <div className='flex p-2 justify-between'>
                <div className='flex flex-col'>

                  <h1 className='font-bold text-xl'>TOYOTA</h1>
                  <p className='text-gray-500'>Electric</p>
                </div>

                <span>
                  <h1 className='text-purple-400 text-xl font-bold'>$99</h1><p className='text-gray-500'>/day</p>
                </span>


              </div>

              <div className='w-full flex justify-center mt-10'>
                <Button variant={"outline"} className={"font-semibold"}>Rent Now</Button>

              </div>


            </div>
          </div>
        </div>


      </div>

      {/* Features */}

      <section className="py-32 bg-surface overflow-hidden">
        <div className="max-w-7xl mx-auto px-8">

          {/* Title */}
          <h2 className="font-headline text-center text-4xl md:text-5xl font-black text-primary tracking-tighter mb-20">
            The Luxe Advantage
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-auto lg:h-[600px]">

            {/* Big Feature */}
            <div className="md:col-span-7 bg-primary-container rounded-xl bg-purple-500  p-12 flex flex-col justify-between relative overflow-hidden group">

              <div className="relative z-10">
                <div className="bg-on-tertiary-container w-16 h-16 rounded-full flex items-center justify-center mb-8">
                  <span className="material-symbols-outlined text-white text-3xl">
                    verified
                  </span>
                </div>

                <h3 className="font-headline text-4xl font-extrabold text-white mb-6">
                  Premium Fleet <br /> Unrivaled Selection
                </h3>

                <p className="text-on-primary-container text-lg max-w-md">
                  Every vehicle in our collection undergoes a 200-point inspection
                  to ensure absolute perfection in performance and aesthetics.
                </p>
              </div>

              {/* Image */}
              <Image
                src="/BMW.jpg"
                alt="Luxury car detail"
                width={500}
                height={300}
                className="absolute -bottom-10 -right-10 w-2/3 opacity-40 group-hover:scale-110 transition-transform duration-700"
              />
            </div>

            {/* Right Side */}
            <div className="md:col-span-5 grid grid-rows-2 gap-8">

              {/* Feature 2 */}
              <div className="bg-surface-container-low rounded-xl p-10 flex items-start gap-6 hover:bg-surface-container-high transition-colors">
                <div className="p-4 bg-tertiary-fixed rounded-xl">
                  <span className="material-symbols-outlined text-on-tertiary-container text-2xl">
                    touch_app
                  </span>
                </div>

                <div>
                  <h4 className="font-headline text-xl font-bold text-primary mb-2">
                    Easy Booking
                  </h4>
                  <p className="text-on-surface-variant">
                    Reserve your elite drive in under 60 seconds with our streamlined digital concierge.
                  </p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="bg-surface-container-low rounded-xl p-10 flex items-start gap-6 hover:bg-surface-container-high transition-colors">
                <div className="p-4 bg-tertiary-fixed rounded-xl">
                  <span className="material-symbols-outlined text-on-tertiary-container text-2xl">
                    support_agent
                  </span>
                </div>

                <div>
                  <h4 className="font-headline text-xl font-bold text-primary mb-2">
                    24/7 Support
                  </h4>
                  <p className="text-on-surface-variant">
                    Our dedicated concierge team is available around the clock for any assistance you need.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>


    </div>
  )
}

export default page