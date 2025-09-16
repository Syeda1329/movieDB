import React from 'react'

export default function Moviecard({image,title,date,per}:any) {
  return (
    <div className='py-6 rounded-2xl overflow-hidden g-2 relative cursor-pointer'>
        <div className='relative'>
          <img src={image} alt="" className='h-[250px] w-full object-cover rounded-2xl'/>
          <p className='text-left bg-black p-2 rounded-full w-[40px] h-[40px] absolute left-2 -bottom-3'> {per}<sup>%</sup></p>
          </div>
        <h2 className='text-1xl text-[#031d33] mt-6 font-bold pt-1 hover:text-[blue] cursor-pointer'>{title}</h2>
        <p className='text-[#031d33] text-1xl'>{date}</p>
          
    </div>
  )
}
