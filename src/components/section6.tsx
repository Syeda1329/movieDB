import React from 'react'
import Moviecard from './moviecard'
import Cardvideo from './cardvideo'

export default function Section6() {


    return (
        <section className='bg-[url("../../public/images.jpg")] bg-no-repeat bg-cover py-8 px-2'>
            <div className='container  lg:max-w-[1300px] mx-auto'>
                <h2 className='text-4xl font-bold pb-3'>Join Today</h2>
                <p>Get access to maintain your own custom personal lists, track what you've seen and search and filter for what to watch next—regardless if it's in theatres, on TV or available on popular streaming services like Netflix, Amazon Prime Video, Zee5, Sun Nxt, and MUBI.</p>
                <button className='py-1 px-3 bg-[purple] rounded-[5px] mt-2'>SignUP</button>
            </div>
        </section>
    )
}
