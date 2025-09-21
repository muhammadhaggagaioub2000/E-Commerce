"use client"
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/bundle';
import { Autoplay } from 'swiper/modules';
import Image from 'next/image';
export default function CategorySwiper({data}:any) {
  
  return (
      
      <Swiper 
      spaceBetween={0}
      slidesPerView={6}
      modules={[Autoplay]}
      autoplay={{ delay: 2500 }}
      onSlideChange={() => console.log('slide change')}
      onSwiper={(swiper) => console.log(swiper)}
    >
      {data.map((category:any) => {
        return (
      
      <SwiperSlide key={category.id} >
        <Image className=' w-full h-[150px] object-cover' src={category.image} width={500} height={500} alt="" />
        <p className='text-2xl text-center'>{category.name}</p>
      </SwiperSlide>
        )
      })}
    </Swiper>
    
  )
}
