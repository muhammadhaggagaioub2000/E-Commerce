"use client"
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function Products() {
  const [products, setProducts] = useState<any[]>([])
  const [filteredProducts, setFilteredProducts] = useState<any[]>([])
  const [search, setSearch] = useState("")

  useEffect(() => {
    async function fetchProducts() {
      let response = await fetch('https://ecommerce.routemisr.com/api/v1/products')
      let { data } = await response.json()
      setProducts(data)
      setFilteredProducts(data) 
       }
    fetchProducts()
  }, [])

  useEffect(() => {
    if (search.trim() === "") {
      setFilteredProducts(products)
    } else {
      let filtered = products.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
      )
      setFilteredProducts(filtered)
    }
  }, [search, products])

  return (
    <div className='container mx-auto w-[80%] my-10 '>
      
      <div className="mb-6 flex justify-center">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 w-full md:w-1/2 focus:outline-none focus:ring-2 focus:ring-emerald-600"
        />
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product: any) => (
            <div key={product.id} className="prod p-3">
              <Card className='gap-2 h-full w-full hover:shadow-lg shadow-emerald-200 transition-all duration-300 border-none'>
                <Link href={`/products/${product.id}`}>
                  <CardHeader>
                    <CardTitle>
                      <img className='w-[100%] rounded-xl' src={product.imageCover} alt={product.title} />
                    </CardTitle>
                    <CardDescription>
                      <p className='text-emerald-700'>{product.category.name}</p>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className='line-clamp-1 font-bold text-xl'>{product.title}</p>
                  </CardContent>
                  <CardFooter className='flex justify-between items-center'>
                    <div>{product.price} EGP</div>
                    <div>{product.ratingsAverage} <i className='fa-solid fa-star text-amber-500'></i></div>
                  </CardFooter>
                </Link>
                <Link href='/wishlist'>
                  <div className='flex justify-end items-end'>
                    <i className='fa-solid fa-heart text-black text-3xl my-3 me-4'></i>
                  </div>
                </Link>
                <div className="flex justify-center items-center">
                  <Link href="/cart">
                    <Button className='cursor-pointer bg-emerald-800 text-white hover:bg-emerald-600 p-3' variant="outline">
                      Add To Cart
                    </Button>
                  </Link>
                </div>
              </Card>
            </div>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">No products found</p>
        )}
      </div>
    </div>
  )
}
