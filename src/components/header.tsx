import React from 'react'
import Navbar from './navbar'
import { TiPlus } from "react-icons/ti";
import Link from 'next/link';
import { FaSearch } from "react-icons/fa";



export default function Header() {
    return (
        <header className='bg-[#031d33] py-5'>
            <div className='container mx-auto max-w-[1300px]'>
                <div className='flex justify-between'>
                    <div className='flex gap-2.5'>

                        <img src="/logo.svg" alt="" className=' w-[154px] inline-block' />

                        <Navbar />
                    </div>
                    <div className='flex gap-3 items-center'>
                        <TiPlus fontSize={25} />
                        <h2 className='text-[16px] font-bold'> <Link href={""}>Login</Link></h2>
                        <FaSearch fontSize={20}
                            color={'#0ac5b2d9'} />

                    </div>
                </div>
            </div>

        </header>
    )
}
