import { useRouter } from 'next/router'
import React, { useState } from 'react'

export default function Section1() {
    const router = useRouter()

    const [search, setSearch] = useState("")
    const handleSearch = (e: any) => {
        e.preventDefault(); // prevent page reload
        if (search.trim() !== '') {
            router.push(`/search?query=${search}`);
        }
    };
    return (
        <section className='bg-[url("../../public/images.jpg")] bg-no-repeat bg-cover lg:py-20 md:py-15 px-2 pb-4'>
            <div className='container  lg:max-w-[1300px] mx-auto'>
                <div className='font-bold'>
                    <h2 className='lg:text-[48px] md:text-[38px] text-[28px]'>Welcome.</h2>
                    <p className='lg:text-[32px] leading-[22px]'>Millions of movies, TV shows and people to discover. Explore now.</p>
                </div>
                <div className=''>

                    <form onSubmit={handleSearch} className='flex lg:mt-20 mt-10  pl-4 rounded-4xl bg-amber-50'>
                        <input value={search} onChange={(e) => setSearch(e.target.value)} type="text" placeholder='Search for a movie, tv show, person......' className='py-3 text-[gray]  grow-1 border-none outline-none' />
                        <button type="submit" className='py-2 px-6 rounded-3xl bg-[#0ac5b2d9] hover:text-[black] cursor-pointer'>
                            Search
                        </button>
                    </form>
                </div>
            </div>


        </section>
    )
}
