import React, { useEffect, useState } from 'react'
import Moviecard from './moviecard'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Scrollbar } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/scrollbar';
import { useRouter } from 'next/router';

export default function Section5() {

    const [movies, setMovies] = useState([])
    const [watch, setWatch] = useState("movie")
    const [loading, setLoading] = useState(false)

    const router = useRouter()


    const apiKey = 'fa8c61acfc6e1b009dd3054a29252db1';
    console.log(loading);


    useEffect(() => {
        setLoading(true)
        fetch(`https://api.themoviedb.org/3/trending/${watch}/day?api_key=${apiKey}`)
            .then((response) => response.json())
            .then((data) => {
                setMovies(data.results);
                setLoading(false)
            })
    }, [watch])
    return (
        <section className='bg-amber-50 py-8 px-2'>
            <div className='container mx-auto lg:max-w-[1300px]'>
                <div className='flex gap-5 items-center'>
                    <div>
                        <h2 className='text-2xl text-[#031d33] font-bold'>Free To Watch</h2>
                    </div>
                    <div className='flex gap-1 border border-[#031d33] rounded-3xl'>
                        <button className={`rounded-3xl py-2 px-6  text-[12px] ${watch == "movie" ? "bg-[#031d33] text-amber-50" : "text-[#031d33]"}`} onClick={() => setWatch("movie")}>Movies</button>
                        <button className={`rounded-3xl py-2 px-6  text-[12px] ${watch == "tv" ? "bg-[#031d33] text-amber-50" : "text-[#031d33]"}`} onClick={() => setWatch("tv")}>TV</button>
                    </div>
                </div>

                {loading ? (<div className='text-center py-12 text-[#031d33] font-semibold text-lg'>
                    Loading movies...
                </div>) :
                    <Swiper
                        scrollbar={{ hide: false }}
                        modules={[Scrollbar]}
                        breakpoints={{
                            320: {
                                slidesPerView: 1,
                                spaceBetween: 10,
                            },
                            480: {
                                slidesPerView: 3,
                                spaceBetween: 10,
                            },
                            768: {
                                slidesPerView: 4,
                                spaceBetween: 20,
                            },
                            1024: {
                                slidesPerView: 6,
                                spaceBetween: 20,
                            },
                            1280: {
                                slidesPerView: 7,
                                spaceBetween: 20,
                            },
                        }}
                        className="mySwiper"
                    >

                        {movies?.map((card: any, index: any) => (
                            <SwiperSlide key={index} onClick={() => router.push(`/movies/${card.id}`)} >
                                <Moviecard image={`https://image.tmdb.org/t/p/original${card.poster_path}`}
                                    title={card.title}
                                    date={card.release_date}
                                    per={Math.round(card?.vote_average * 10)} /></SwiperSlide>
                        ))}

                    </Swiper>

                }



            </div>

        </section>
    )
}
