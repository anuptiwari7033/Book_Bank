import React, { useEffect, useState } from 'react';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
// import List from '../../public/List.json'
import Card from './Card.jsx';

const Facecard = () => {
    // const freecard=List.filter((sard)=>sard.categery==="free");
    const [freecard, setFreecard] = useState([]);
    useEffect(() => {
        fetch('/List.json')
            .then(res => res.json())
            .then(data => {
                setFreecard(data.filter((sard) => sard.categery === "free"));
            });
    }, []);
    var settings = {
        dots: true,
        infinite: false,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 3,
        initialSlide: 0,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    infinite: true,
                    dots: true
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    initialSlide: 2
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    };

    return (
        <>

            <div className='max-w-screen-2xl container mx-auto md:px-20 px-4'>

                <div>
                    <h1 className='text-xl font-semibold'>Free Offered Courses</h1>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Accusantium veritatis alias pariatur ad dolor repudiandae eligendi corporis nulla non suscipit, iure neque earum?</p>
                </div>

                <div>
                    <Slider {...settings}>
                        {freecard.map((item) => (
                            <Card item={item} key={item.id} />

                        ))}
                    </Slider>
                </div>
            </div>
        </>
    )
}

export default Facecard
