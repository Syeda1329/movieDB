import React, { useEffect, useState } from 'react'

export default function Video({ movieId, type, onClick }: any) {

    const [videos, setVideos] = useState<any>([])

    useEffect(() => {
        fetch(`https://api.themoviedb.org/3/${type}/${movieId}/videos?api_key=fa8c61acfc6e1b009dd3054a29252db1`).then((response) => (response.json())).then((data) => setVideos(data.results))
    }, [])


    const trailers = videos.filter((video: any) => video.type === "Trailer" && video.site === "YouTube")

    console.log(trailers);


    return (
        <div className='w-full max-w-[1000px] bg-black fixed top-[50%] h-[600px] -translate-y-2/4 left-0 right-0 mx-auto z-50'>
            <button className='text-white text-3xl absolute right-5 top-3 cursor-pointer' onClick={onClick}>X</button>
            <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${trailers[0]?.key}`}
                title={trailers[0]?.name}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
            ></iframe>
        </div>
    )
}
