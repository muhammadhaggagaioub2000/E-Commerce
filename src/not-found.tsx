"use client"
import React from 'react'
import Image from 'next/image'
import error from "../../../public/error.svg"
export default function NotFound() {
  return (
    <>
 <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <Image src={error} alt="404 Error Page" />
      <h2 className="text-3xl font-semibold mb-4">Page Not Found</h2>
      <a
        href="/"
        className="px-6 py-3 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition"
      >
        Back to Home
      </a>
    </div>    </>
  )
}
