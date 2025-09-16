import React from 'react'

export default function CreditCard({ image, name, title }: any) {
  return (
    <div>
      <div className='py-6 rounded-2xl overflow-hidden g-2 relative'>
        <div className='relative'>
          <img src={image} alt="" className='h-[250px] w-full object-cover rounded-2xl' />

        </div>
        <h2 className='text-1xl text-amber-50 mt-6 font-bold pt-1 hover:text-[#96e5f3] cursor-pointer'>{title}</h2>
        <p className='text-amber-50 text-1xl'>{name}</p>

      </div>
    </div>

  )
}
