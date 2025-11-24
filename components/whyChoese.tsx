import React from 'react'
import { Button } from './ui/button'
import Image from 'next/image'
import BrandsSlider from './sliders/Brandsliders'

function Whyusechoe() {
  return (
    <section className=' py-20  md:px-7 lg:px-16 px-5 w-full 2xl:flex 2xl:flex-col 2xl:items-center bg-[#DADADD]' >
<div className=' 2xl:w-[1200px]   '>
<h3 className='text-center text-[45px] w-full font-bold text-[#2E2E2F] manro'>Why choose our crm</h3>
<div className='flex md:flex-row  flex-col gap-x-20 py-10 md:justify-center lg:mt-20 mt-10'>
    <div className='md:w-[40%] whuchoesSec1left h-[350px] flex flex-col justify-center'>
        <h3 className='md:text-[35px] text-[25px] mb-6 font-semibold text-[#2E2E2F] manro'>Stop Productivity Leaks, Start Delivering More</h3>
        <div className='flex  gap-x-4 h-fit'>
           <div className='gap-y-5 flex-col  flex text-[#2E2E2F]'>
             <p>Most teams waste 40% of their workday and don't even know it. Apploye's productivity monitoring exposes the hidden time drains and productivity killers.</p>
             <p>See the real story behind the work to understand what actually gets accomplished. Our smart monitoring shows you which activities drive outcomes, which ones waste time.</p>
           </div>
        </div>
    </div>
<div className='md:w-[40%]  md:flex  mt-10 md:mt-0  whuchoesSec1rigth'>
    <img src="/w1.webp" alt=""  className='rounded-4xl shadow shadow-[#6C47FF] h-[350px] w-full'/>
</div>
</div>
<div className='flex md:flex-row-reverse  flex-col gap-x-20 py-10 md:justify-center lg:mt-20 mt-10'>
    <div className='md:w-[40%] whuchoesSec2left h-[350px] flex flex-col justify-center'>
        <h3 className='md:text-[35px] text-[25px] mb-6 font-semibold text-[#2E2E2F]'>Stop Productivity Leaks, Start Delivering More</h3>
        <div className='flex  gap-x-4 h-fit'>
           <div className='gap-y-5 flex-col  flex text-[#2E2E2F]'>
             <p>Most teams waste 40% of their workday and don't even know it. Apploye's productivity monitoring exposes the hidden time drains and productivity killers.</p>
             <p>See the real story behind the work to understand what actually gets accomplished. Our smart monitoring shows you which activities drive outcomes, which ones waste time.</p>
           </div>
        </div>
    </div>
<div className='md:w-[40%]  md:flex  mt-10 md:mt-0  whuchoesSec2rigth'>
    <img src="/w1.webp" alt=""  className='rounded-4xl shadow shadow-[#6C47FF] h-[350px] w-full'/>
</div>
</div>

<div className='flex md:flex-row  flex-col gap-x-20 py-10 md:justify-center lg:mt-20 mt-10'>
    <div className='md:w-[40%] whuchoesSec3left h-[350px] flex flex-col justify-center'>
        <h3 className='md:text-[35px] text-[25px] mb-6 font-semibold text-[#2E2E2F]'>Stop Productivity Leaks, Start Delivering More</h3>
        <div className='flex  gap-x-4 h-fit'>
           <div className='gap-y-5 flex-col  flex text-[#2E2E2F]'>
             <p>Most teams waste 40% of their workday and don't even know it. Apploye's productivity monitoring exposes the hidden time drains and productivity killers.</p>
             <p>See the real story behind the work to understand what actually gets accomplished. Our smart monitoring shows you which activities drive outcomes, which ones waste time.</p>
           </div>
        </div>
    </div>
<div className='md:w-[40%]  md:flex  mt-10 md:mt-0  whuchoesSec3rigth'>
    <img src="/w1.webp" alt=""  className='rounded-4xl shadow shadow-[#6C47FF] h-[350px] w-full'/>
</div>
</div>

</div> 


    </section>
  )
}

export default Whyusechoe