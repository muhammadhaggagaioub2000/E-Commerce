import React from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default async function AllProducts() {
    let response = await fetch(`https://ecommerce.routemisr.com/api/v1/products`, { cache: "no-store" })
    let { data } = await response.json()

    return (
        <div className='container mx-auto w-[80%] my-10'>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
                {data.map((product: any) => {
                    return (
                        <div key={product.id} className="p-3">
                            <Card className='h-full w-full hover:shadow-lg shadow-emerald-200 transition-all duration-300 border-none'>
                                <Link href={`/products/${product.id}`}>
                                    <CardHeader>
                                        <CardTitle>
                                            <img className='w-full h-[250px] object-cover rounded-lg' src={product.imageCover} alt={product.title} />
                                        </CardTitle>
                                        <CardDescription>
                                            <p className='text-emerald-700 font-medium'>{product.category.name}</p>
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <p className='line-clamp-1 font-bold text-lg'>{product.title}</p>
                                    </CardContent>
                                    <CardFooter className='flex justify-between items-center'>
                                        <span className='font-semibold'>{product.price} EGP</span>
                                        <span>{product.ratingsAverage} <i className='fa-solid fa-star text-amber-500'></i></span>
                                    </CardFooter>
                                </Link>

                                <div className='flex justify-end mt-3'>
                                    <Link href='/wishlist'>
                                        <i className='fa-solid fa-heart text-black text-2xl hover:text-red-600 cursor-pointer'></i>
                                    </Link>
                                </div>

                                <div className="flex justify-center mt-2 mb-3">
                                    <Link href="/cart">
                                        <Button className='bg-emerald-800 text-white hover:bg-emerald-600 p-3 rounded-lg' variant="outline">
                                            Add To Cart
                                        </Button>
                                    </Link>
                                </div>
                            </Card>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
