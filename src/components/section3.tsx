import React, { useEffect, useState } from 'react'
import Moviecard from './moviecard'
import Cardvideo from './cardvideo'
import { Scrollbar } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/scrollbar';
import { Swiper, SwiperSlide } from 'swiper/react'
import Video from './video';

export default function Section3() {


    const [trailer, setTrailer] = useState("all")
    const [trailers, setTrailers] = useState([])
    const [showModal, setShowModal] = useState<any>(false)
    const [movieid, setMovieId] = useState<any>(null)
    const [type, setType] = useState<any>(null)



    useEffect(() => {
        fetch(`https://api.themoviedb.org/3/trending/${trailer}/day?api_key=fa8c61acfc6e1b009dd3054a29252db1`)
            .then((response) => (response.json()))
            .then((data) => setTrailers(data.results))
    }, [trailer])

    return (
        <>
            <section className='bg-[url("../../public/images.jpg")] bg-no-repeat bg-cover py-8 px-2'>
                <div className='container  lg:max-w-[1300px] mx-auto'>
                    <div className='flex flex-wrap gap-5 items-center'>
                        <div>
                            <h2 className='text-2xl text-[#031d33] font-bold'>Latest Trailers</h2>
                        </div>
                        <div className='flex gap-1 border border-[#031d33] rounded-3xl cursor-pointer'>
                            <button className={`rounded-3xl py-2 px-6  text-[12px] cursor-pointer ${trailer == "all" ? "bg-[#031d33] text-amber-50" : "text-[#031d33]"}`} onClick={() => setTrailer("all")}>All</button>
                            <button className={`rounded-3xl py-2 px-6  text-[12px]  cursor-pointer ${trailer == "tv" ? "bg-[#031d33] text-amber-50" : "text-[#031d33]"}`} onClick={() => setTrailer("tv")}>TV</button>
                            <button className={`rounded-3xl py-2 px-6  text-[12px] cursor-pointer ${trailer == "movie" ? "bg-[#031d33] text-amber-50" : "text-[#031d33]"}`} onClick={() => setTrailer("movie")}>Movies</button>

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

                        {trailers?.map((card: any, index) => (

                            <SwiperSlide>  <Cardvideo onClick={() => { setShowModal(true); setType(card.media_type); setMovieId(card.id) }}
                                image={`https://image.tmdb.org/t/p/w355_and_h200_multi_faces${card.poster_path}`}
                                title={card.title || card.name}
                                date={card.release_date || card.first_air_date} /></SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </section>
            {showModal ? <Video onClick={() => setShowModal(false)} movieId={movieid} type={type} /> : null}

        </>
    )
}
