import React, {useEffect} from 'react'
import AOS from "aos";
import "aos/dist/aos.css";

function Hero() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);
  
  return (
    <div className='w-full flex justify-center p-3 py-15'>
        <div className='text-center w-full md:w-[60%] lg:w-[45%]'>
            <h1 data-aos="fade-down" data-aos-delay="300" className='text-3xl md:text-5xl font-medium'>
              Get The <span className='text-blue-800'>Right Job</span>
            </h1>
            <h1 className='text-3xl font-medium animate-bounce my-3 md:text-4xl'>You Deserve</h1>
            <p data-aos="fade-up" data-aos-delay="300" className='text-gray-500 md:text-1xl'>
              100,000,000 Job is wating for right now
            </p>
            <form data-aos="zoom-in" data-aos-delay="300" action="" className='shadow-md flex rounded-3xl overflow-hidden mt-5'>
                <input type="text" className='w-full outline-0 py-2 px-4' placeholder='Find yourfavorite job'/>
                <button className='bg-blue-800 px-6 text-white rounded-3xl shadow-lg hover:bg-blue-900 transition-colors'>Search</button>
            </form>
        </div>
    </div>
  )
}

export default Hero