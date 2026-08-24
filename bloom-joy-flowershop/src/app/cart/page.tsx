"use client"
import CartItems from '@/components/cart/CartItems'
import CartSummary from '@/components/cart/CartSummary'
import Link from 'next/link'
import React from 'react'

 const Page = () => {
  return (
    <main className='w-full'>
        <section className='container mx-auto max-w-7xl p-6'>
          <h1 className='text-lg md:text-2xl font-medium text-balance mb-6'>Your Cart</h1>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            <div className='md:col-span-2'>
            <CartItems/>
             <Link href="/#bouquetlist" className=" block text-center text-muted-foreground mt-4 hover:text-brand-primary hover:underline">Continue Shopping</Link>
            </div>
            <CartSummary/>
            </div>
        </section>
    </main>
  )
}

export default Page