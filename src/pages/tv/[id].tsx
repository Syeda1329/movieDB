import CreditCard from '@/components/credit-card';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react'
import { FaRegHeart } from "react-icons/fa6";
import { IoMdPlay } from "react-icons/io";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/scrollbar';
import { Scrollbar } from 'swiper/modules';
import Review from '@/components/review';




export default function SingleCard() {
    const router = useRouter()
    const id = router?.query?.id
    const [movie, setMovieDetail] = useState<any>({})

    const [credits, setCredits] = useState<any>([])
    const [reviews, setReviews] = useState<any>()

    const apiKey = 'fa8c61acfc6e1b009dd3054a29252db1';

    useEffect(() => {
        if (!id) return;
        fetch(`https://api.themoviedb.org/3/tv/${id}?api_key=${apiKey}`)
            .then((response) => response.json())
            .then((data) => setMovieDetail(data))

        fetch(`https://api.themoviedb.org/3/tv/${id}/credits?api_key=${apiKey}`)
            .then((response) => response.json())
            .then((data) => setCredits(data.cast))

        fetch(`https://api.themoviedb.org/3/tv/${id}/reviews?api_key=${apiKey}`)
            .then((response) => response.json())
            .then((data) => setReviews(data.results))

    }, [id])


    console.log(movie);
    return (
        <>
            <section className='bg-no-repeat bg-cover py-8 px-3 bg-amber-400'
                style={{
                    background: `linear-gradient(#0000007d,#0000007d), url(https://image.tmdb.org/t/p/original${movie?.backdrop_path})`,
                }}>
                <div className='container mx-auto xl:max-w-[1300px]'>
                    <div className='grid grid-cols-12 gap-3.5'>
                        <div className='md:col-span-3 col-span-12'>
                            <img src={`https://image.tmdb.org/t/p/original${movie?.poster_path}`} alt="" className='h-[450px] w-full object-cover rounded-2xl' />
                        </div>
                        <div className='md:col-span-9 col-span-12 pt-6'>
                            <h2 className='text-[36px] font-bold'>{movie?.name} <span className='font-normal'>(2025)</span></h2>
                            <div className='flex gap-1.5'>
                                <p>{movie?.release_date} (PK)</p>
                                <p>{movie?.genres?.map((gen: any) => gen.name).join(", ")}</p>
                            </div>
                            <div className='flex gap-5.5 py-4 items-center pt-20'>
                                <div className='p-3 rounded-full bg-black'><FaRegHeart /></div>
                                <div className='p-3 rounded-full bg-black'><FaRegHeart /></div>
                                <div className='p-3 rounded-full bg-black'><FaRegHeart /></div>
                                <div className='flex gap-2 items-center font-bold'><IoMdPlay fontSize={20} /> Play Trailer</div>
                            </div>
                            <div>

                                <h3 className='text-2xl font-bold py-5 '>Overview</h3>
                                <p className='pb-8'>{movie?.overview}</p>
                            </div>
                            {/* <div className='flex justify-between'>
                            <div className=''>
                                <h2 className='font-bold'>James Gunn</h2>
                                <h3>Director, Writer</h3>
                            </div>
                            <div className=''>
                                <h2 className='font-bold'> James Gunn</h2>
                                <h3>Director, Writer</h3>
                            </div>
                            <div className=''>
                                <h2 className='font-bold'>James Gunn</h2>
                                <h3>Director, Writer</h3>
                            </div>
                        </div> */}
                        </div>

                    </div>
                </div>
            </section>
            <section className='py-20 bg-black'>
                <div className='container mx-auto xl:max-w-[1300px]'>
                    <h2 className='text-3xl text-amber-50 font-bold'>Top Billed Cast</h2>
                    <Swiper
                        scrollbar={{
                            hide: false,
                        }}
                        modules={[Scrollbar]}
                        className="mySwiper"
                        breakpoints={{
                            640: {
                                slidesPerView: 2,
                                spaceBetween: 20,
                            },
                            768: {
                                slidesPerView: 4,
                                spaceBetween: 40,
                            },
                            1024: {
                                slidesPerView: 7,
                                spaceBetween: 10,
                            },
                        }}
                    >

                        {credits?.map((card: any, index: any) => (
                            <SwiperSlide key={index}>

                                <CreditCard image={`https://image.tmdb.org/t/p/original${card?.profile_path}`}
                                    name={card?.character}
                                    title={card?.name} />
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    {reviews?.length > 0 ? <h3 className='text-4xl font-bold mb-5'>Review</h3> : null}
                    {reviews?.map((card: any, index: number) => (

                        <Review image={card?.image}
                            name={card?.author}
                            review={card?.content} />

                    ))}


                </div>
            </section>
        </>
    )
}
