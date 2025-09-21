"use client"
import Image from "next/image";
import img1 from "../../../../public/img1.jpg"
import img2 from "../../../../public/img2.jpg"
import img3 from "../../../../public/img3.jpg"
import img4 from "../../../../public/img4.jpg"
import img5 from "../../../../public/img5.jpg"
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/bundle';

export default function MainSlider() {
  return (
    <div>
        <div className="w-[50%] h-[300px] mx-auto flex my-5  ">
    <div className="lft w-4/6">
        <Swiper
      spaceBetween={0}
      slidesPerView={1}
    >
      <SwiperSlide><Image className="w-full h-[300px] object-cover" src={img1} alt=""/></SwiperSlide>
      <SwiperSlide><Image className="w-full h-[300px] object-cover" src={img2} alt=""/></SwiperSlide>
      <SwiperSlide><Image className="w-full h-[300px] object-cover" src={img3} alt=""/></SwiperSlide>
      <SwiperSlide><Image className="w-full h-[300px] object-cover" src={img4} alt=""/></SwiperSlide>
    </Swiper>
         
    </div>
    <div className="right w-2/6">
        <Image className="w-full h-[150px] object-cover" src={img3} alt="" />
            <Image className="w-full h-[150px] object-cover" src={img2} alt="" />           

    </div>

  </div>

    </div>
  )
}
