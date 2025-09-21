import React from 'react'
import CategorySwiper from '../CategorySwiper/page'

export default async function Categories() {
  let response = await fetch('https://ecommerce.routemisr.com/api/v1/categories')
  let { data } = await response.json()

  return (
    <div className="container mx-auto w-[80%] my-10">
      <h1 className="text-2xl font-bold mb-5 text-center md:text-left">Shop Popular Categories</h1>
      
      <div className="flex flex-wrap ">
        <div className=" w-full md:w-2/2">
        <CategorySwiper data={data} />
        </div>

      </div>
    </div>
  )
}
