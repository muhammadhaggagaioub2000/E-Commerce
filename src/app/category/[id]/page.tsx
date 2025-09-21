import axios from 'axios'
import Image from 'next/image';
import React from 'react'

export default async function CategoriesDetails({params}:any) {
    let {id} = await params
    let {data} = await axios.get(`https://ecommerce.routemisr.com/api/v1/categories/${id}`)
    let category = await data.data    
  return (
        <div className="conatainer mx-auto w-[80%]   ">        
        <div className=" flex flex-col gap-3 justify-center items-center h-[80vh]  ">
      <img className="w-1/2 h-[350px] object-contain rounded-lg" src={category.image} alt={data.title} />
        <p className='text-2xl text-emerald-800'>{category.name}</p>
   </div>
    </div>
  )
}
