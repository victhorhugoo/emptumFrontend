// page.tsx
"use client"

import { Suspense } from 'react';
import { Banners } from '@/components/home/banners';
import { data } from '@/data';
import { ProductListSkeleton } from '@/components/home/product-list-skeleton';
import { ArtesaisProducts } from '@/components/home/artesanais-products';
import { BebidasProducts } from '@/components/home/bebidas-products';
import { PorcoesProducts } from '@/components/home/porcoes-products';

export default function Page() {
  return(
    <main className='grid grid-cols-1 gap-2 overflow-hidden'>
      {/* ===== Carrosel ===== */}
      <section className="relative h-[20vh] md:h-screen lg:h-screen    overflow-hidden p-4 xs:p-4 md:p-4 lg:p-8">
        <Banners list={data.banners}/>
      </section>

      {/* ======= SECTION Título categoria ======= */}
      <section
        className="relative h-[8vh] md:hidden lg:hidden flex flex-col items-center justify-center text-white overflow-hidden p-0 xs:p-4 md:p-4 lg:p-4 ">
        <div className='md:hidden absolute left-0 right-0 mx-auto w-full max-w-full h-[100px] bg-transparent flex justify-center items-center'>
          <h1 className='w-full h-full flex items-center justify-center Michroma-regular text-6xl font-extrabold text-what opacity-50 leading-none'>ARTESANAIS</h1>
        </div>
      </section>

      {/* ======= SECTION A ======= */}
      <Suspense fallback={<ProductListSkeleton/>}>
          <ArtesaisProducts list={data.products}/>
      </Suspense>

      {/* ======= SECTION Título categoria ======= */}
      <section
        className="relative h-[8vh] md:hidden lg:hidden flex flex-col items-center justify-center text-white overflow-hidden p-0 xs:p-4 md:p-4 lg:p-4 ">
        <div className='md:hidden absolute left-0 right-0 mx-auto w-full max-w-full h-[100px] bg-transparent flex justify-center items-center'>
          <h1 className='w-full h-full flex items-center justify-center Michroma-regular text-6xl font-extrabold text-white opacity-50 leading-none'>BEBIDAS</h1>
        </div>
      </section>

      {/* ======= SECTION B ======= */}
      <Suspense fallback={<ProductListSkeleton/>}>
          <BebidasProducts list={data.products}/>
      </Suspense>

      {/* ======= SECTION Título categoria ======= */}
      <section
        className="relative h-[8vh] md:hidden lg:hidden flex flex-col items-center justify-center text-white overflow-hidden p-0 xs:p-4 md:p-4 lg:p-4 ">
        <div className='md:hidden absolute left-0 right-0 mx-auto w-full max-w-full h-[100px] bg-transparent flex justify-center items-center'>
          <h1 className='w-full h-full flex items-center justify-center Michroma-regular text-6xl font-extrabold text-amber-400 opacity-50 leading-none'>PORÇÕES</h1>
        </div>
      </section>

      {/* ======= SECTION C ======= */}
      <Suspense fallback={<ProductListSkeleton/>}>
          <PorcoesProducts list={data.products}/>
      </Suspense>

    </main>
  );
}
