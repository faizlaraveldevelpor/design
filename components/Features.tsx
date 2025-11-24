'use client'
import React from 'react'
import { Button } from './ui/button'
import FeatureSlider from './sliders/Featuresslider'

function Features() {
  return (
  <section className='  py-10  md:px-7 lg:px-16 px-5 w-full 2xl:flex 2xl:justify-center bg-[#DADADD]'>
<div className=' 2xl:w-[1200px]    relative feature'>
<p className='text-[16px] opacity-0  text-center featureText manro'>Get the peace of mind you deserve</p>
<h3 className='lg:text-[30px] opacity-0 md:text-[25px] font-bold text-center text-[#2E2E2F] featureHeading manro'>Complete Monitoring System for Remote & Hybrid Teams</h3>
<h3 className='lg:text-[30px] opacity-0 md:text-[25px] font-bold text-center mb-5  text-[#2E2E2F] featureHeading manro'>Remote & Hybrid Teams</h3>
<div className='flex justify-center opacity-0 featureSlider'>
<div className='lg:w-[60%] px-5 border-[#6C47FF]  py-5   border gap-x-10    flex lg:flex-row flex-col justify-start rounded-2xl ' style={{
          background: `linear-gradient(160deg,rgba(218, 218, 221, 1) -10%, rgba(108, 71, 255, 1) 100%)`
          
        }}>
<div className='lg:w-[20%] gap-y-5 flex lg:flex-col justify-center  flex-row gap-x-8 flex-wrap lg:justify-center h-full '>
    <Button className='text-center flex justify-start rounded-4xl cursor-pointer bg-[#6C47FF] hover:bg-[#6C47FF]  hover:scale-[1.05]  hover:duration-300   border-[#DADADD] border py-3 manro text-[13px] text-[#DADADD]  text-center w-full'><p className='text-center'>Monitoring</p></Button>
    <Button className='text-center flex justify-start rounded-4xl cursor-pointer bg-[#DADADD] border hover:bg-[#6C47FF]  hover:scale-[1.05]  hover:duration-300 w-full   border-black text-[2E2E2F] py-3 manro text-[13px] hover:text-[#DADADD] hover:border-[#DADADD]'>Productivity</Button>
    <Button className='text-center flex justify-start rounded-4xl cursor-pointer bg-[#DADADD] border hover:bg-[#6C47FF]  hover:scale-[1.05]  hover:duration-300 w-full   border-black text-[2E2E2F] py-3 manro text-[13px] hover:text-[#DADADD] hover:border-[#DADADD]'>Time Tracking</Button>
    <Button className='text-center flex justify-start rounded-4xl cursor-pointer bg-[#DADADD]  hover:bg-[#6C47FF]  hover:scale-[1.05]  hover:duration-300  w-full border-black border hover:text-[#DADADD] text-[2E2E2F] py-3 manro text-[13px] hover:border-[#DADADD]'> Invoicing</Button>
    <Button className='text-center flex justify-start rounded-4xl cursor-pointer bg-[#DADADD] border hover:bg-[#6C47FF]  hover:scale-[1.05]  hover:duration-300  w-full border-black text-[2E2E2F] py-3 manro text-[13px] hover:text-[#DADADD] hover:border-[#DADADD]'>Reporting</Button>
</div>
<div className='lg:w-[80%]  h-fit '>
    <FeatureSlider/>
</div>
</div>
</div>

</div> 


    </section>
)
}

export default Features