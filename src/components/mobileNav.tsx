import React from 'react'
import { FaSearch } from 'react-icons/fa';
import { GiHamburgerMenu } from "react-icons/gi";


export default function mobileNav() {
    return (
        <div className='container '>
            <div className='grid grid-cols-12'>
                <div className='col-span-3'>
                    <GiHamburgerMenu />

                </div>
                <div className='col-span-3'>
                    <img src="/logo.svg" alt="" />
                </div>
                <div className='col-span-3'>
                    <FaSearch fontSize={20}
                        color={'#0ac5b2d9'} />

                </div>

            </div>

        </div>
    )
}
