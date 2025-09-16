import React, { useEffect, useState } from 'react'
import Moviecard from './moviecard'
import { Scrollbar } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css';
import 'swiper/css/scrollbar';
import { useRouter } from 'next/router';

export default function Section4() {

    const router = useRouter()
    const apiKey = 'fa8c61acfc6e1b009dd3054a29252db1';
    const [popular, setPopular] = useState("now_playing")
    const [movies, setMovies] = useState([])

    useEffect(() => {
        fetch(`https://api.themoviedb.org/3/movie/${popular}?api_key=${apiKey}`)
            .then((response) => response.json())
            .then((data) => setMovies(data.results))
    }, [popular])

    return (
        <section className='bg-amber-50 py-8 px-2'>
            <div className='container mx-auto lg:max-w-[1300px]'>
                <div className='flex flex-wrap gap-5 items-center'>
                    <div>
                        <h2 className='text-2xl text-[#031d33] font-bold'>What's Popular</h2>
                    </div>
                    <div className='flex flex-wrap lg:gap-1 border border-[#031d33] lg:rounded-3xl'>
                        <button className={`lg:rounded-3xl py-2 px-6    max-sm:w-[50%]  text-[12px] ${popular == "now_playing" ? "bg-[#031d33] text-amber-50" : "text-[#031d33]"}`} onClick={() => setPopular("now_playing")}>Now Playing</button>

                        <button className={`lg:rounded-3xl py-2 px-6  max-sm:w-[50%] text-[12px] ${popular == "popular" ? "bg-[#031d33] text-amber-50" : "text-[#031d33]"}`} onClick={() => setPopular("popular")}>Popular</button>
                        <button className={`lg:rounded-3xl py-2 px-6   max-sm:w-[50%]  text-[12px] ${popular == "top_rated" ? "bg-[#031d33] text-amber-50" : "text-[#031d33]"}`} onClick={() => setPopular("top_rated")}>Top Rated</button>
                        <button className={`lg:rounded-3xl py-2 px-6   max-sm:w-[50%]  text-[12px] ${popular == "upcoming" ? "bg-[#031d33] text-amber-50" : "text-[#031d33]"}`} onClick={() => setPopular("upcoming")}>UP Coming</button>
                    </div>
                </div>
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



                    <div className='flex gap-6'>
                        {movies?.map((card: any, index) => (
                            <SwiperSlide onClick={() => router.push(`/movies/${card.id}`)} key={index}>
                                <Moviecard image={`https://image.tmdb.org/t/p/original${card.poster_path}`}
                                    title={card.title}
                                    date={card.release_date}
                                    per={Math.round(card?.vote_average * 10)} /></SwiperSlide>


                        ))}
                    </div>
                </Swiper>
            </div>

        </section>
    )
}
