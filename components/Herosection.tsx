"use client"
import React, { useEffect } from 'react'
import { Button } from './ui/button'
import Image from 'next/image'
import BrandsSlider from './sliders/Brandsliders'
import gsap from 'gsap'

function Herosection() {

  return (
    <section className=' pt-20  md:px-7 lg:px-16 px-5 w-full 2xl:flex 2xl:flex-col 2xl:items-center overflow-x-hidden ' style={{
          background: `linear-gradient(160deg,rgba(218, 218, 221, 1) -10%, rgba(108, 71, 255, 1) 100%)`
          
        }}>
<div className=' 2xl:w-[1200px] flex md:flex-row flex-col gap-x-5 py-20 md:justify-between  '>
<div className='md:w-[50%] hero-left'>
  <h3 className='lg:text-[45px] md:text-[30px] font-extrabold text-[#2E2E2F] manro'>Smart AI-Powered Employee <br /> Management System</h3>
  <p className='manro py-2 text-[#2E2E2F] lg:w-[400px] md:w-[300px]'>We manage & monitor your workforce productivity, performance, and activity with intelligent insights so you can run your business stress-free.</p>
  <span className='flex gap-x-2 mt-5'>
     <Button className=' flex justify-center cursor-pointer bg-[#2E2E2F] text-white    hover:scale-[1.05] hover:duration-300  hover:border-black lg:px-8 rounded-4xl py-5 border-[#DADADD] border manro text-[19px]'>Book a demo</Button>
    <Button className=' flex justify-center rounded-4xl cursor-pointer bg-[#6C47FF] hover:bg-[#6C47FF]  hover:scale-[1.05]  hover:duration-300 lg:px-8 border-[#DADADD] border py-5 manro text-[19px]'>Start for Free</Button>

  </span>
    
</div>
<div className='md:w-[50%]  md:flex justify-end mt-10 md:mt-0  hero-rigth '>
  <img src={`https://a.storyblok.com/f/172398/1864x1048/ddef76f990/attendance-management.png/m/1900x0/filters:format(webp):quality(90)`} className='lg:w-[550px]  lg:h-[350px] md:w-[400px] md:h-[250px] shadow-[#4C2EDC] shadow-2xs rounded-2xl'    alt='img'/>
</div>
</div> 
<div className='2xl:w-[1200px]'>
<BrandsSlider/>
</div>

    </section>
  )
}

export default Herosection