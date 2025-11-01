/** */
// page.tsx
"use client"

import { useState, useRef } from 'react';
import Image from "next/image"

type ItemData = {
  id: number;
  image: string;
  alt: string;
  info: string;
  title: string;
  description: string;
  bg: string;
};

const itemsData: ItemData[]= [
  // ... seus dados
  {
    id: 1,
    image: '/assets/banners/burguer1.png',
    alt: 'Primeiro banner',
    info: 'Você vai se apaixonar!',
    title: 'COLESLAW',
    description: 'Pão brioche, suculento blend bovino de 150g, queijo mussarela, bacon e uma salada coleslaw com toque agridoce. Uma combinação, simplesmente perfeita.',
    bg: 'radial-gradient(circle,#BA55D3,#4B0082)',
  },
  {
    id: 2,
    image: '/assets/banners/burguer2.png',
    alt: 'Segundo banner',
    info: 'O Clássico muito bem feito!',
    title: 'ORIGINAL',
    description: 'Pão brioche, suculento blend de 150g, queijo mussarela, bacon, alface americano, tomate e maionese da casa.',
    bg: 'radial-gradient(circle,#4682B4,#2F4F4F)',
  },
  {
    id: 3,
    image: '/assets/banners/burguer3.png',
    alt: 'Terceiro banner',
    info: 'O clássico de Frango!',
    title: 'CHICKEN CRISPY',
    description: 'Pão brioche, frango empanado, maionese da casa, bacon, cebola, alface americano, tomate, cream cheese. Nosso Clássico de frango, simplesmente o melhor sanduíche de frango de todos!',
    bg: 'radial-gradient(circle,#DAA520,#8B4513)',
  },
  {
    id: 4,
    image: '/assets/banners/burguer4.png',
    alt: 'quarto banner',
    info: 'Sabor sem culpa!',
    title: 'BBQ',
    description: 'Pão brioche, suculento blend bovino de 150g, queijo cheddar, barbecue, bacons e anéis de cebola bem fritinhos.',
    bg: 'radial-gradient(circle,#FF6347,#8B4513)',
  },
  {
    id: 5,
    image: '/assets/banners/burguer5.png',
    alt: 'Quinto banner',
    info: ' Para as grandes fomes, um oponente a altura!',
    title: 'DOUBLE STEAK',
    description: 'Pão brioche, dois suculentos blendes bovinos de 120g cada, queijo cheddar, bacons, bastante barbecue e onions rings bem fritinhas.',
    bg: 'radial-gradient(circle,#FF8C00,#FF69B4)',
  },
  {
    id: 6,
    image: '/assets/banners/burguer6.png',
    alt: 'sexto banner',
    info: ' Para se lambuzar!',
    title: 'AVALANCHE',
    description: 'Pão Brioche, suculento blend bovino de 150g, uma avalanche de creme de cheddar, cebola caramelizada e bacon picado. ',
    bg: 'radial-gradient(circle,#FF8C00,#800000)',
  },
  {
    id: 7,
    image: '/assets/banners/burguer7.png',
    alt: 'setimo banner',
    info: 'Quentes emoções!',
    title: 'RED CRUST',
    description: 'Pão brioche, suculento blend bovino de 150g, mussarela empanada super crocante, bacon e nosso maravilhoso molho agridoce levemente apimentado.',
    bg: 'radial-gradient(circle,#FFA500,#2F4F4F)',
  },
];

export default function Page() {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const touchEndX = e.changedTouches[0].clientX;
    const touchDiff = touchEndX - touchStartX.current;

    if (touchDiff > 50) { // Deslize para a direita (anterior)
      handleClickLeft();
    } else if (touchDiff < -50) { // Deslize para a esquerda (próximo)
      handleClickRight();
    }
  };

  const handleClickLeft = () => {
    setActiveIndex((prev) => (prev === 0 ? itemsData.length - 1 : prev - 1));
  };

  const handleClickRight = () => {
    setActiveIndex((prev) => (prev === itemsData.length - 1 ? 0 : prev + 1));
  };

  const transformClass = (index: number) => {
    if (index === activeIndex) {
      return 'translate-x-0';
    } else if (index < activeIndex) {
      return '-translate-x-[full]';
    } else {
      return 'translate-x-[full]';
    }
  };
  const activeItem = itemsData[activeIndex];
  const backgroundStyle = { backgroundImage: activeItem.bg };
  
  return(
    <main className='grid grid-cols-1 gap-2'>
      <section className=" relative h-screen flex flex-col items-center justify-center bg-[radial-gradient(circle,#7f3d9e,#6d00d9)] text-white overflow-hidden p-4"
      style={backgroundStyle}>
        {/* Container principal - Adicionada lógica de touch */}
        <div
          className="relative w-full max-w-7xl h-full top-0"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
            <div className='md:hidden absolute left-0 right-0 mx-auto w-full max-w-full h-[100px] bg-transparent flex justify-center items-center'>
              <h1 className='w-full h-full flex items-center justify-center Michroma-regular text-6xl font-extrabold text-white opacity-30 leading-none'>ARTESANAIS</h1>
            </div>
          {itemsData.map((item: ItemData, index: number) => (
            <div
              key={item.id}
              className={`absolute inset-0 flex flex-col md:flex-row items-center justify-center transition-transform duration-500 ${transformClass(index)}`}
            >
              {/* Informação e título para mobile */}
              <div className={`flex flex-col items-center text-center md:items-end md:text-right justify-center gap-2 w-full md:w-[70%] lg:w-1/2 mt-8 md:mt-0 md:hidden ${transformClass(index)}`}>
                {/* food-information */}
                <h2 className={`${transformClass(index) ? 'text-3xl md:text-5xl lg:text-7xl leading-[1em] font-poppins font-bold transition-transform duration-600 delay-450' : 'transition-transform duration-600'} ${transformClass(index)} `}>{item.title}</h2>
                <p className={`${transformClass(index) ? 'text-amber-400 text-sm md:text-base font-bold transition-transform duration-600 delay-350' : 'transition-transform duration-600'} ${transformClass(index)} `}>{item.info}
      
                </p>
              </div>
      
              {/* food-img - Imagem ajustada para ser responsiva */}
              <div className="relative w-[90%] h-[300px] xs:w-1/2 xs:h-[300px] md:h-[500px] flex items-center justify-center ">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 430px) 90vw, (max-width: 768px) 50vw, 50vw"
                  className={`object-contain transform transition-transform duration-700 delay-400 drop-shadow-[0_0_25px_rgba(0,0,0,0.5)]   ${
                    index !== activeIndex ? 'rotate-0 ' : '-rotate-15 transition-transform duration-600 '
                  }`}
      
                />
              </div>
              {/* content - Conteúdo ajustado para telas menores */}
              <div className={`flex flex-col items-center text-center md:items-end md:text-right justify-center gap-3 md:gap-2 w-full md:w-[70%] lg:w-1/2 mt-8 md:mt-0 ${transformClass(index)}`}>
                <div className="hidden md:block text-right">
                  {/* food-information */}
                  <p className={`${transformClass(index) ? 'text-amber-400 text-sm md:text-base font-bold transition-transform duration-600 delay-350' : 'transition-transform duration-600'} ${transformClass(index)} `}>{item.info}</p>
      
                  <h2 className={`${transformClass(index) ? 'text-3xl md:text-5xl lg:text-7xl leading-[1em] font-poppins font-bold transition-transform duration-600 delay-450' : 'transition-transform duration-600'} ${transformClass(index)} `}>{item.title}</h2>
                </div>
      
                {/* description*/}
                <p className={`${transformClass(index) ? 'text-gray-300 text-xs md:text-sm lg:text-base text-center md:text-right max-w-sm md:max-w-md  transition-transform duration-600 delay-500' : 'transition-transform duration-600'} ${transformClass(index)} `}>
                  {item.description}
                </p>
      
                {/* information */}
                <button className="border-2 border-indigo-800 rounded-full h-[35px] w-[120px] md:h-[45px] md:w-[150px] uppercase bg-[#beff1b] text-black px-4 py-1 cursor-pointer font-bold mt-4">
                  Comprar
                </button>
              </div>
            </div>
          ))}
        </div>
        {/* Botões de navegação (visíveis apenas em telas maiores que `md`) */}
        <div className="hidden md:flex absolute w-full px-4 justify-between items-center top-1/2 -translate-y-1/2 z-10">
          <button onClick={handleClickLeft} className="w-[40px] h-[40px] md:w-[50px] md:h-[50px] border-0 rounded-full cursor-pointer bg-[#beff1b] hover:bg-cyan-800 flex items-center justify-center p-2">
            <Image src='/assets/ui/arrow-white.png' alt="Seta esquerda" width={20} height={20} className="transform rotate-180"/>
          </button>
          <button onClick={handleClickRight} className="w-[40px] h-[40px] md:w-[50px] md:h-[50px] border-0 rounded-full cursor-pointer bg-[#beff1b] hover:bg-cyan-800 flex items-center justify-center p-2">
            <Image src='/assets/ui/arrow-white.png' alt="Seta direita" width={20} height={20}/>
          </button>
        </div>
        {/* Indicadores de slide */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 md:gap-4">
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold">0{activeIndex + 1}</h3>
          <ul className="flex gap-2 md:gap-2.5">
            {itemsData.map((_: ItemData, index: number) => (
              <li
                key={index}
                className={`w-[40px] h-[5px] rounded-sm ${
                  index === activeIndex ? 'bg-gray-200' : 'bg-[#beff1b]'
                }`}
              ></li>
            ))}
          </ul>
        </div>
      </section>
      <section className="relative h-screen flex flex-col items-center justify-center bg-[radial-gradient(circle,#7f3d9e,#6d00d9)] text-white overflow-hidden p-4"
    style={backgroundStyle}>
      {/* Container principal - Adicionada lógica de touch */}
      <div 
        className="relative w-full max-w-7xl h-full top-0"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
          <div className='md:hidden absolute left-0 right-0 mx-auto w-full max-w-full h-[100px] bg-transparent flex justify-center items-center'>
            <h1 className='w-full h-full flex items-center justify-center Michroma-regular text-6xl font-extrabold text-white opacity-30 leading-none'>ARTESANAIS</h1>
          </div>
        {itemsData.map((item: ItemData, index: number) => (
          <div
            key={item.id}
            className={`absolute inset-0 flex flex-col md:flex-row items-center justify-center transition-transform duration-500 ${transformClass(index)}`}
          >

            {/* Informação e título para mobile */}
            <div className={`flex flex-col items-center text-center md:items-end md:text-right justify-center gap-2 w-full md:w-[70%] lg:w-1/2 mt-8 md:mt-0 md:hidden ${transformClass(index)}`}>
              {/* food-information */}
              <h2 className={`${transformClass(index) ? 'text-3xl md:text-5xl lg:text-7xl leading-[1em] font-poppins font-bold transition-transform duration-600 delay-450' : 'transition-transform duration-600'} ${transformClass(index)} `}>{item.title}</h2>

              <p className={`${transformClass(index) ? 'text-amber-400 text-sm md:text-base font-bold transition-transform duration-600 delay-350' : 'transition-transform duration-600'} ${transformClass(index)} `}>{item.info}
                
              </p>
            </div>
            
            {/* food-img - Imagem ajustada para ser responsiva */}
            <div className="relative w-[90%] h-[300px] xs:w-1/2 xs:h-[300px] md:h-[500px] flex items-center justify-center ">
              <Image 
                src={item.image} 
                alt={item.alt}
                fill
                sizes="(max-width: 430px) 90vw, (max-width: 768px) 50vw, 50vw"
                className={`object-contain transform transition-transform duration-700 delay-400 drop-shadow-[0_0_25px_rgba(0,0,0,0.5)]   ${
                  index !== activeIndex ? 'rotate-0 ' : '-rotate-15 transition-transform duration-600 ' 
                }`} 
                
              />
            </div>
            {/* content - Conteúdo ajustado para telas menores */}
            <div className={`flex flex-col items-center text-center md:items-end md:text-right justify-center gap-3 md:gap-2 w-full md:w-[70%] lg:w-1/2 mt-8 md:mt-0 ${transformClass(index)}`}>
              <div className="hidden md:block text-right">
                {/* food-information */}
                <p className={`${transformClass(index) ? 'text-amber-400 text-sm md:text-base font-bold transition-transform duration-600 delay-350' : 'transition-transform duration-600'} ${transformClass(index)} `}>{item.info}</p>
                
                <h2 className={`${transformClass(index) ? 'text-3xl md:text-5xl lg:text-7xl leading-[1em] font-poppins font-bold transition-transform duration-600 delay-450' : 'transition-transform duration-600'} ${transformClass(index)} `}>{item.title}</h2>
              </div>
              
              {/* description*/}
              <p className={`${transformClass(index) ? 'text-gray-300 text-xs md:text-sm lg:text-base text-center md:text-right max-w-sm md:max-w-md  transition-transform duration-600 delay-500' : 'transition-transform duration-600'} ${transformClass(index)} `}>
                {item.description}
              </p>
              
              {/* information */}
              <button className="border-2 border-indigo-800 rounded-full h-[35px] w-[120px] md:h-[45px] md:w-[150px] uppercase bg-[#beff1b] text-black px-4 py-1 cursor-pointer font-bold mt-4">
                Comprar
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Botões de navegação (visíveis apenas em telas maiores que `md`) */}
      <div className="hidden md:flex absolute w-full px-4 justify-between items-center top-1/2 -translate-y-1/2 z-10">
        <button onClick={handleClickLeft} className="w-[40px] h-[40px] md:w-[50px] md:h-[50px] border-0 rounded-full cursor-pointer bg-[#beff1b] hover:bg-cyan-800 flex items-center justify-center p-2">
          <Image src='/assets/ui/arrow-white.png' alt="Seta esquerda" width={20} height={20} className="transform rotate-180"/>
        </button>
        <button onClick={handleClickRight} className="w-[40px] h-[40px] md:w-[50px] md:h-[50px] border-0 rounded-full cursor-pointer bg-[#beff1b] hover:bg-cyan-800 flex items-center justify-center p-2">
          <Image src='/assets/ui/arrow-white.png' alt="Seta direita" width={20} height={20}/>
        </button>
      </div>

      {/* Indicadores de slide */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 md:gap-4">
        <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold">0{activeIndex + 1}</h3>
        <ul className="flex gap-2 md:gap-2.5">
          {itemsData.map((_: ItemData, index: number) => (
            <li
              key={index}
              className={`w-[40px] h-[5px] rounded-sm ${
                index === activeIndex ? 'bg-gray-200' : 'bg-[#beff1b]'
              }`}
            ></li>
          ))}
        </ul>
      </div>
    </section>
    </main>
  );
}


