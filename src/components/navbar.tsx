import Link from 'next/link'
import React from 'react'

export default function Navbar() {
  return (
    <nav>
      <ul className='hidden lg:flex gap-7 text-[16px] font-bold md:hidden sm:hidden'>
        <li><Link href={""}>Movies</Link></li>
        <li><Link href={""}>TV Shows</Link></li>
        <li><Link href={""}>People</Link></li>
        <li><Link href={""}>More</Link></li>
      </ul>
    </nav>
  )
}
