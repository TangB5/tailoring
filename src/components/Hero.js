'use client'
import Slider from "react-slick";
import Slide from "./SLide";


export default function Hero() {
    let settings = {
        dots: true,
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        pauseOnHover: true
    };
    const slideData=[
        {
            id:0,
            title:"trending fashion",
            mainTitle:"women's latest fashion sales",
            imageUrl:"/gaby/1.png",
            price:"40000fcfa",
        },
        {
            id:1,
            title:"new arrivals",
            mainTitle:"family latest fashion sales",
            imageUrl:"/gaby/3.png",
            price:"140000fcfa",
        },
        {
            id:2,
            title:"up to 50% off",
            mainTitle:"men's latest fashion sales",
            imageUrl:"/gaby/2.png",
            price:"45000fcfa",
        },

    ];
    return (
        <div className="">
            <div className="container pt-6 lg:pt-0 mx-auto">
<Slider {...settings}>
   {slideData.map((item)=>{

return <Slide
 key={item.id}
 title={item.title}
 mainTitle={item.mainTitle}
 imageUrl={item.imageUrl}
 price={item.price}
/>
    })}
</Slider>
            </div>
        </div>
    );
}