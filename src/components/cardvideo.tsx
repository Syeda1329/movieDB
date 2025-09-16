import React from 'react'
import { FaPlay } from "react-icons/fa";


export default function Cardvideo({image,title,date,onClick}:any) {
    return (
        <div className='py-6 rounded-2xl overflow-hidden inline-block g-2 relative cursor-pointer' onClick={onClick}>
            <img src={image} alt="" className='h-[170px] w-full object-cover rounded-2xl' />
            {/* <video src=""></video> */}
            <div className='text-center'>
                <h2 className='text-[15px] font-bold pt-2'>{title}</h2>
                <p className='text-[15px]'>{date}</p>
                <FaPlay className='absolute top-25 right-[46%]  '
                fontSize={32}
                color='neutral'/>
            </div>

        </div>
    )
}
