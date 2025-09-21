import { NextRequest, NextResponse } from "next/server";




export async function GET(req:NextRequest) 
{
      let response = await fetch('https://ecommerce.routemisr.com/api/v1/products')
    let data = await response.json()
    return NextResponse.json(data)
}