import Moviecard from '@/components/moviecard'
import { useRouter } from 'next/router'
import React, { useEffect, useState } from 'react'

export default function index() {
    const router = useRouter()
    const search = router?.query?.query

    const [movies, setMovies] = useState<any>()
    const [tvshows, setTvShows] = useState<any>()

    useEffect(() => {
        if (search) {
            fetch(`https://api.themoviedb.org/3/search/movie?query=${search}&api_key=fa8c61acfc6e1b009dd3054a29252db1`)
                .then((response) => response.json())
                .then((data) => setMovies(data.results))

            fetch(`https://api.themoviedb.org/3/search/tv?query=${search}&api_key=fa8c61acfc6e1b009dd3054a29252db1`)
                .then((response) => response.json())
                .then((data) => setTvShows(data.results))
        }
    }, [search])


    return (
        <>
            <section className='py-10 px-2'>
                <div className='container grid grid-cols-12 mx-auto max-w-[1300px] gap-5'>
                    <div className='col-span-12'><h2 className='text-3xl text-black'>Movies</h2></div>
                    {movies?.map((item: any, index: any) => (
                        <div className='col-span-3'  onClick={() => router.push(`/movies/${item.id}`)}>
                            <Moviecard image={item.poster_path ? `https://image.tmdb.org/t/p/original${item.poster_path}` : "https://asfansayani.github.io/mymovieapp/assets/placeholder-CfGxyh0i.jpg" } title={item.title} date={item.release_date} per="10" />
                        </div>
                    ))}

                </div>
            </section>

            <section className='py-10 px-2'>
                <div className='container mx-auto max-w-[1300px] grid grid-cols-12 gap-4'>
                    <div className='col-span-12'>
                        <h2 className='text-3xl text-black'>TV</h2>
                    </div>
                    {tvshows?.map((items: any, index: any) => (
                        <div className='col-span-3' onClick={() => router.push(`/tv/${items.id}`)}>
                            <Moviecard image={`https://image.tmdb.org/t/p/original${items.poster_path}`} title={items.original_name} date={items.first_air_date} per="10" />
                        </div>

                    ))}


                </div>

            </section>
        </>

    )
}
