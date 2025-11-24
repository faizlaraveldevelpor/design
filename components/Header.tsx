'use client'
import React, { useEffect, useState } from 'react'
import { Button } from './ui/button'
import { CiLogin } from 'react-icons/ci'


function Header() {
  const [scroll,setscroll]=useState<number>(0)
  if (scroll==0) {
window.addEventListener("scroll",()=>setscroll(scrollY))
  }
  
  return (
    <div className='sticky top-0 left-0 z-50 drop-shadow shadow-amber-400'>
<header className=' px-5 py-7 lg:px-0 md:px-7 absolute w-full 2xl:justify-center 2xl:flex  ' style={{

        }}>
        <div className={` px-6   rounded-4xl border  h-[60px] flex items-center justify-between  lg:mx-10 2xl:w-[1200px] ${scroll>0?"bg-[#DADADD]":""}   hover:bg-[#DADADD] hover:shadow-none`}>
<div className='gap-x-8 flex items-center  '>
    <h3 className='cursor-pointer text-[#6C47FF] mr-5'>Logo</h3>
    <span className='cursor-pointer hover:text-[#6C47FF] text-[#2E2E2F] font-medium manro'>Products</span>
    <span className='cursor-pointer hover:text-[#6C47FF] text-[#2E2E2F] font-medium manro'>Solutions</span>
    <span className='mr-3 cursor-pointer hover:text-[#6C47FF] text-[#2E2E2F] font-medium manro '>Pricing</span>
    </div>
    <div className='gap-x-2 flex items-center '>
    <span className='mr-3 cursor-pointer hover:text-[#6C47FF] text-[#2E2E2F] font-medium manro'>Demo</span>
    <Button className=' flex justify-center cursor-pointer bg-[#2E2E2F] rounded-4xl text-white    hover:scale-[1.05] hover:duration-300 border border-[#DADADD]  hover:border-black manro px-4 '><p className='flex gap-x-1 '> <CiLogin className='size-5  '/>Login</p></Button>
    <Button className=' flex justify-center cursor-pointer bg-[#6C47FF] rounded-4xl hover:bg-[#6C47FF] border border-[#DADADD]  hover:scale-[1.05]  hover:duration-300 px-6 manro'>Start for Free</Button>
    </div>
        </div>
    
    </header>
    </div>
    
  )
}

export default Header