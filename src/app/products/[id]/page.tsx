import React from 'react'

export default async function ProductDetails({params}:any) {
    let {id} = await params
    let response = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
    let {data} = await response.json()
    console.log(data);
  return (
<div className="container w-[80%] mx-auto flex justify-center h-[80vh] items-center overflow-hidden">
  <div className="grid grid-cols-12 gap-10 w-[80%] mx-auto ">
        <div className="lft col-span-12 md:col-span-4">
      <img className="w-full rounded-lg" src={data.imageCover} alt={data.title} />
    </div>
    <div className="right col-span-12 md:col-span-8 flex flex-col justify-center gap-10 ">
      <p className="text-xl font-bold">{data.title}</p>
      <div className="flex justify-between">
      <p className="text-lg text-green-600">{data.price} EGP</p>
    <p>  <i className='fa-solid fa-star text-amber-500'>  </i>{data.ratingsAverage}</p>
    </div>
      <p className="text-gray-600">{data.description}</p>
      <button className="bg-green-600 text-white py-3 px-4 rounded-lg mt-4 cursor-pointer hover:bg-green-800">Add To Card</button>
    </div>

  </div>
</div>


  )
}
