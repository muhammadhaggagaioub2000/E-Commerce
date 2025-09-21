import axios from 'axios'
import Image from 'next/image';
import React from 'react'

export default async function BrandsDetails({ params }: any) {
  let { id } = await params
   let { data } =   await axios.get(`https://ecommerce.routemisr.com/api/v1/brands/${id}`)
   let BrandsDetails = await data.data
    console.log(BrandsDetails);
  
  return (
    <div className="container mx-auto w-[80%]">
      <div className="flex flex-col gap-3 justify-center items-center h-[80vh]">
        <Image className="w-1/2 h-[350px] object-contain rounded-lg" width={200} height={200} src={BrandsDetails.image} alt=""  />
        <p className="text-2xl text-emerald-800 font-bold">{BrandsDetails.name}</p>
      </div>
    </div>
  )
}
