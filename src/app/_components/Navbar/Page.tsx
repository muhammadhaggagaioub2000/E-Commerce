"use client"
import { signOut, useSession } from "next-auth/react"
import Link from "next/link"
import { useState } from "react"
import { FaBars, FaTimes } from "react-icons/fa"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { data:session, status } = useSession()


  return (
    <nav className="bg-white text-black sticky top-0 z-20 shadow-md">
      <div className="container flex justify-between items-center w-[90%] mx-auto py-4">
        <div className="flex items-center gap-2 text-2xl font-bold">
          <i className="fa-solid fa-cart-shopping text-emerald-600 text-2xl"></i>
          <Link href="" className="hover:text-emerald-600 transition">
            fresh cart
          </Link>
        </div>

        <ul className="hidden lg:flex gap-8 items-center font-medium text-gray-700">
          {status === "authenticated" && (
            <>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/cart">Cart</Link></li>
              <li><Link href="/wishlist">Wishlist</Link></li>
              <li><Link href="/products">Products</Link></li>
              <li><Link href="/category">Categories</Link></li>
              <li><Link href="/brands">Brands</Link></li>
            </>
          )}
          {status === "loading" && <li>Loading...</li>}
        </ul>

        <div className="hidden lg:flex gap-6 items-center text-lg font-medium">
          

          <ul className="flex gap-5">
            {status === "unauthenticated" && (
            <>
             
                <li><Link href="/login">Login</Link></li>
                <li><Link href="/register">Register</Link></li>
              </>
            )}
            {status === "authenticated" && (
              <>
              <Link href="/cart" className="relative group">
            <i className="fa-solid fa-cart-shopping text-3xl text-gray-500 group-hover:scale-110 transition"></i>
            <span className="absolute -top-2 -right-2 bg-emerald-800 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">0</span>
          </Link>
                <li>
                <button
                  onClick={() => signOut({ callbackUrl: "/login" })}
                  className="hover:text-emerald-600 transition"
                >
                  Sign Out
                </button>
              </li>

              <h1>Hello <span className="text-emerald-700">{session.user.name}</span></h1>
              </>
            )}
          </ul>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-2xl focus:outline-none"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-gray-50 px-6 py-6 shadow-inner animate-slideDown">
          <ul className="flex flex-col gap-4 text-lg font-medium">
            {status === "authenticated" && (
              <>
            <li><Link href="/" onClick={() => setOpen(false)}>Home</Link></li>
            <li><Link href="/cart" onClick={() => setOpen(false)}>Cart</Link></li>
                <li><Link href="/wishlist" onClick={() => setOpen(false)}>Wishlist</Link></li>
                <li><Link href="/products" onClick={() => setOpen(false)}>Products</Link></li>
                <li><Link href="/category" onClick={() => setOpen(false)}>Categories</Link></li>
                <li><Link href="/brands" onClick={() => setOpen(false)}>Brands</Link></li>
              </>
            )}
          </ul>

          <div className="flex flex-col gap-4 mt-6 text-lg font-medium">
            {status === "unauthenticated" && (
              <>
                <Link href="/login" onClick={() => setOpen(false)}>Login</Link>
                <Link href="/register" onClick={() => setOpen(false)}>Register</Link>
              </>
            )}
            {status === "authenticated" && (
              <button
                onClick={() => { signOut({ callbackUrl: "/login" }); setOpen(false) }}
                className="hover:text-emerald-600 transition text-left"
              >
                Sign Out
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
