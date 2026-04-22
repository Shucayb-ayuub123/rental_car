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
              <Image src={"/BMW.jpg"} alt='mmm'  width={300} height={400} />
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
              <Image src={"/BMW.jpg"} alt='mmm'  width={300} height={400} />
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
              <Image src={"/BMW.jpg"} alt='mmm'  width={300} height={400} />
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
    </div>
  )
}

export default page