import Image from 'next/image'
import React from 'react'


const page = () => {
  return (
    <div className='mb-10'>
      {/* Hero section */}
      <div className='h-150 p-10  flex justify-between items-center gap-30 mt-20 pb-20  bg-gray-50'>
        <div className='w-1/2 px-10 space-y-5'>
          <h1 className='font-semibold text-6xl'> <span className='text-purple-500'>Redefining the </span><br />
            Art of Travel.</h1>
          <p className='text-gray-500'>
            At LUXE DRIVE, we believe every journey should be as remarkable as <br /> the destination. <br />
            We curate a fleet that blends engineering excellence with  unparalleled comfort.
          </p>
        </div>

        <div className='w-1/2  py-30 flex justify-center'>
          <Image src={"/ICE.avif"} width={400} height={100} className='z-20 rounded-lg' alt='Hero-img' />
          <div className='bg-gray-300 w-50 h-50 -left-110 top-83 z-10 relative rounded-lg '>

          </div>
        </div>
      </div>

      <div className=' flex bg-gray-100 h-100 py-20'>
        <div className='w-1/2 px-10 py-10'>
          <h1 className='font-bold text-2xl'>Our Legacy</h1>
          <div className='w-20 h-1 rounded-md mt-2 bg-purple-500 mb-5'></div>
          <p className='leading-7'>
            To provide a seamless, premium mobility experience that empowers our clients to explore the world with confidence, style, and absolute peace of mind. We don't just rent cars; we deliver the keys to your next great story.
          </p>
        </div>
        <div className='w-1/2 px-10 py-10'>
          <h1 className='font-bold text-2xl'>Our Mission</h1>
          <div className='w-20 h-1 rounded-md mt-2 bg-purple-500 mb-5 '></div>
          <p className='leading-7'>

            Founded in a small boutique garage in Zurich, LUXE DRIVE has expanded to 45 global hubs. For over two decades, we have maintained a standard of excellence that has made us the first choice for discerning travelers and industry leaders.
          </p>
        </div>
      </div>

      <div className='bg-gray-20  py-15'>
        {/* Heading */}
        <div className='flex justify-center items-center flex-col space-y-2 mb-20'>
          <h1 className='font-bold text-5xl'>
            The Minds Behind the Drive
          </h1>
          <p className='text-center text-gray-500 text-sm'>Our team of automotive experts and hospitality veterans work tirelessly to ensure <br />
            your experience is nothing short of perfect.</p>
        </div>

        <div className='flex px-30 '>
          <div className='w-1/2 h-30'>
            <Image src={'/Headcustomer.jpg'} className='rounded-lg  mb-2' width={500} height={800} alt='' />
           

              <h6 className='font-semibold text-md text-blue-600'>Founder & CEO</h6>
              <h1 className='text-2xl font-bold my-1'>Marcus Vance</h1>
              <p>Visionary leader with 30 years in luxury logistics. <br />
                Marcus founded LUXE DRIVE with a single vintage <br /> Porsche and a dream of bespoke service.</p>
           
          </div>
          <div>
            <div></div>
            <div></div>

          </div>
        </div>

      </div>


    </div>
  )
}

export default page