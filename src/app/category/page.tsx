import Image from 'next/image';
import React from 'react'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Link from 'next/link';
 export default async function Category() {
  let response = await fetch('https://ecommerce.routemisr.com/api/v1/categories')
  let { data } = await response.json()
  console.log(data);
  
  return (
    <div className="container w-[80%] mx-auto my-10">
    <div className='grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-5'>
      {data.map((item:any) => {
        return (
    <div key={item._id }>
    <Link href={`/category/${item._id}`}>
    <Card className='h-full flex flex-col hover:shadow-lg shadow-emerald-200 transition-all duration-300 cursor-pointer '>
    <CardHeader>
    <CardTitle><Image className='w-full h-[250px] object-cover 'src={item.image} alt={item.name} width={200} height={200} /></CardTitle>
  </CardHeader>
  <CardContent>
    <p className='text-center text-emerald-800 fs-2'>{item.name}</p>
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
