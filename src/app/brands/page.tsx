import Image from 'next/image';
import React from 'react'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Link from 'next/link';

export default async function Brands() {
  let response = await fetch('https://ecommerce.routemisr.com/api/v1/brands')
  let { data } = await response.json()
  console.log(data);
  
  return (
    <div className="container w-[80%] mx-auto my-10">
      <h1 className="text-4xl  my-8 text-emerald-600 text-center">All Brands</h1>
      <div className='grid grid-cols-1 lg:grid-cols-4 md:grid-cols-3 gap-5'>
        {data.map((brand:any) => {
          return (
            <div key={brand._id}>
              <Link href={`/brands/${brand._id}`}>
                <Card className='h-full flex flex-col hover:shadow-lg shadow-emerald-200 transition-all duration-300 cursor-pointer '>
                  <CardHeader>
                    <CardTitle>
                      <Image 
                        className='w-full h-[250px] object-contain bg-white rounded-md' 
                        src={brand.image} 
                        alt={brand.name} 
                        width={200} 
                        height={200} 
                      />
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className='text-center text-emerald-800 fs-2'>{brand.name}</p>
                  </CardContent>
                </Card>
              </Link>
            </div>
          )
        })}
      </div>
    </div>
  )
}
