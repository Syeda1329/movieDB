import React from 'react'

export default function Review({ image, name, review }: any) {
  return (
    <div className='p-5 bg-gray-200 mb-4 rounded-2xl'>
      <div className='flex gap-3 items-center'>
        {image ? <img src={image} alt="" className='h-[50px] w-[50px] object-cover rounded-full' /> : <span className='h-[50px] w-[50px] rounded-full text-neutral-950 bg-amber-100 text-center content-center font-bold text-2xl uppercase'>{name.substring(0, 1)}</span>}

        <h2 className='text-neutral-950'>A review by <span className='lg:text-2xl test-[16px] font-bold'>{name}</span></h2>
      </div>
      <p className='text-black text-1xl lg:line-clamp-2'>{review}</p>
    </div>
  )
}
