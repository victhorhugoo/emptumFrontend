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

type ItemData2 = {
  id: number;
  image: string;
  alt: string;
  info: string;
  title: string;
  description: string;
  bg: string;
};

const itemsData2: ItemData2[]= [
  {
    id: 1,
    image: '/assets/banners/10.png',
    alt: 'Primeiro banner',
    info: 'Você vai se apaixonar!',
    title: 'COLESLAW',
    description: 'Pão brioche, suculento blend bovino de 150g, queijo mussarela, bacon e uma salada coleslaw com toque agridoce. Uma combinação, simplesmente perfeita.',
    bg: 'radial-gradient(circle,#4682B4,#2F4F4F)',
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
  /* === State & refs para a SECTION A === */
  const [activeA, setActiveA] = useState(0);
  const touchStartA = useRef(0);

  const handleTouchStartA = (e: React.TouchEvent) => {
    touchStartA.current = e.touches[0].clientX;
  };
  const handleTouchEndA = (e: React.TouchEvent) => {
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchEndX - touchStartA.current;
    if (diff > 50) handleClickLeftA();
    else if (diff < -50) handleClickRightA();
  };
  const handleClickLeftA = () => {
    setActiveA(prev => (prev === 0 ? itemsData.length - 1 : prev - 1));
  };
  const handleClickRightA = () => {
    setActiveA(prev => (prev === itemsData.length - 1 ? 0 : prev + 1));
  };
  const transformClassA = (index: number) => {
    if (index === activeA) return 'translate-x-0';
    if (index < activeA) return '-translate-x-[100vw]';
    return 'translate-x-[100vw]';
  };
  const backgroundStyleA = { backgroundImage: itemsData[activeA].bg };

  /* === State & refs para a SECTION B (independente) === */
  const [activeB, setActiveB] = useState(0);
  const touchStartB = useRef(0);

  const handleTouchStartB = (e: React.TouchEvent) => {
    touchStartB.current = e.touches[0].clientX;
  };
  const handleTouchEndB = (e: React.TouchEvent) => {
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchEndX - touchStartB.current;
    if (diff > 50) handleClickLeftB();
    else if (diff < -50) handleClickRightB();
  };
  const handleClickLeftB = () => {
    setActiveB(prev => (prev === 0 ? itemsData.length - 1 : prev - 1));
  };
  const handleClickRightB = () => {
    setActiveB(prev => (prev === itemsData.length - 1 ? 0 : prev + 1));
  };
  const transformClassB = (index: number) => {
    if (index === activeB) return 'translate-x-0';
    if (index < activeB) return '-translate-x-[100vw]';
    return 'translate-x-[100vw]';
  };
  const backgroundStyleB = { backgroundImage: itemsData[activeB].bg };

  /* === State & refs para a SECTION C === */
  const [activeC, setActiveC] = useState(0);
  const touchStartC = useRef(0);

  const handleTouchStartC = (e: React.TouchEvent) => {
    touchStartC.current = e.touches[0].clientX;
  };
  const handleTouchEndC = (e: React.TouchEvent) => {
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchEndX - touchStartC.current;
    if (diff > 50) handleClickLeftC();
    else if (diff < -50) handleClickRightC();
  };
  const handleClickLeftC = () => {
    setActiveC(prev => (prev === 0 ? itemsData.length - 1 : prev - 1));
  };
  const handleClickRightC = () => {
    setActiveC(prev => (prev === itemsData.length - 1 ? 0 : prev + 1));
  };
  const transformClassC = (index: number) => {
    if (index === activeC) return 'translate-x-0';
    if (index < activeC) return '-translate-x-[100vw]';
    return 'translate-x-[100vw]';
  };
  const backgroundStyleC = { backgroundImage: itemsData[activeC].bg };

  return(
    <main className='grid grid-cols-1 gap-2'>
      {/* ======= SECTION A ======= */}
      <section
        className="relative h-[70vh] xs:h-screen md:h-screen lg:h-screen flex flex-col items-center justify-center text-white overflow-hidden p-0 xs:p-4 md:p-4 lg:p-4 bg-[url('/assets/banners/3.jpeg')] bg-cover bg-center"
        
        
      >
        <div
          className="relative w-full max-w-7xl md:m-0 lg:m-8 h-full top-0 bg-black/60"
          onTouchStart={handleTouchStartA}
          onTouchEnd={handleTouchEndA}
        >
          <div className='md:hidden absolute left-0 right-0 mx-auto w-full max-w-full h-[100px] bg-transparent flex justify-center items-center'>
            <h1 className='w-full h-full flex items-center justify-center Michroma-regular text-6xl font-extrabold text-white opacity-30 leading-none'>ARTESANAIS</h1>
          </div>

          {itemsData.map((item: ItemData, index: number) => (
            <div
              key={`A-${item.id}`}
              className={`absolute inset-0 flex flex-col md:flex-row items-center justify-center transition-transform duration-500 overflow-hidden ${transformClassA(index)}`}
            >
              {/* mobile info */}
              <div className={`flex flex-col items-center text-center md:items-end md:text-right justify-center gap-2 w-full md:w-[70%] lg:w-1/2 mt-0 xs:mt-8 md:mt-8 lg:mt-8 md:hidden ${transformClassA(index)}`}>
                <h2 className={`${transformClassA(index) ? 'text-3xl md:text-5xl lg:text-7xl leading-[1em] font-poppins font-bold transition-transform duration-600 delay-450 text-amber-500' : 'transition-transform duration-600'} ${transformClassA(index)} `}>{item.title}</h2>

                <p className={`${transformClassA(index) ? 'text-amber-300 text-sm md:text-base font-bold transition-transform duration-600 delay-350' : 'transition-transform duration-600'} ${transformClassA(index)} `}>
                  {item.info}
                </p>
                <p className={`${transformClassA(index) ? 'text-gray-300 text-xs md:text-sm lg:text-base text-center md:text-right max-w-sm md:max-w-md transition-transform duration-600 delay-500' : 'transition-transform duration-600'} ${transformClassA(index)} `}>{item.description}</p>
              </div>
              {/* image */}
              <div className="relative w-[90%] h-[300px] xs:w-1/2 xs:h-[300px] md:h-[500px] flex items-center justify-center max-w-full "
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 430px) 90vw, (max-width: 768px) 50vw, 50vw"
                  className={`${transformClassA(index) ? 'object-cover xs:object-contain md:object-contain lg:object-contain transform transition-transform duration-700 delay-800 drop-shadow-[0_0_25px_rgba(0,0,0,0.5)]' : 'transition-transform duration-700'} ${transformClassA(index)} `}
                />
              </div>

              {/* content */}
              <div className={`flex flex-col items-center text-center md:items-end md:text-right justify-center gap-3 md:gap-2 w-full md:w-[70%] lg:w-1/2 mt-4 xs:mt-8 md:mt-8 lg:mt-8 ${transformClassA(index)}`}>
                <div className="hidden md:block text-right">
                  <p className={`${transformClassA(index) ? 'text-amber-400 text-sm md:text-base font-bold transition-transform duration-500 delay-1050' : 'transition-transform duration-500'} ${transformClassA(index)} `}>{item.info}</p>

                  <h2 className={`${transformClassA(index) ? 'text-3xl md:text-5xl lg:text-7xl leading-[1em] font-poppins font-bold transition-transform duration-600 delay-450' : 'transition-transform duration-600'} ${transformClassA(index)} `}>{item.title}</h2>
                </div>
                <p className={`${transformClassA(index) ? 'hidden text-gray-300 text-xs md:text-sm lg:text-base text-center md:text-right max-w-sm md:max-w-md transition-transform duration-600 delay-500' : 'transition-transform duration-600'} ${transformClassA(index)} `}>{item.description}</p>
                <button className="hidden border-2 border-indigo-800 rounded-full h-[35px] w-[120px] md:h-[45px] md:w-[150px] uppercase bg-[#beff1b] text-black px-4 py-1 cursor-pointer font-bold mt-4">
                  Comprar
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* nav buttons A */}
        <div className="hidden md:flex absolute w-full px-4 justify-between items-center top-1/2 -translate-y-1/2 z-10">
          <button onClick={handleClickLeftA} className="w-[40px] h-[40px] md:w-[50px] md:h-[50px] border-0 rounded-full cursor-pointer bg-[#beff1b] hover:bg-cyan-800 flex items-center justify-center p-2">
            <Image src='/assets/ui/arrow-white.png' alt="Seta esquerda" width={20} height={20} className="transform rotate-180"/>
          </button>
          <button onClick={handleClickRightA} className="w-[40px] h-[40px] md:w-[50px] md:h-[50px] border-0 rounded-full cursor-pointer bg-[#beff1b] hover:bg-cyan-800 flex items-center justify-center p-2">
            <Image src='/assets/ui/arrow-white.png' alt="Seta direita" width={20} height={20}/>
          </button>
        </div>

        {/* indicators A */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 md:gap-4">
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold">0{activeA + 1}</h3>
          <ul className="flex gap-2 md:gap-2.5">
            {itemsData.map((_, index: number) => (
              <li key={`indA-${index}`} className={`w-[40px] h-[5px] rounded-sm ${ index === activeA ? 'bg-gray-200' : 'bg-[#beff1b]' }`}></li>
            ))}
          </ul>
        </div>
      </section>

      {/* ======= SECTION B ======= */}
      <section
        className="relative h-[75vh] xs:h-screen md:h-screen lg:h-screen flex flex-col items-center justify-center text-white overflow-hidden p-0 xs:p-4 md:p-4 lg:p-4 "
        style={backgroundStyleB}
      >
        <div 
          className="relative w-full max-w-7xl h-full top-0"
          onTouchStart={handleTouchStartB}
          onTouchEnd={handleTouchEndB}
        >
          <div className='md:hidden absolute left-0 right-0 mx-auto w-full max-w-full h-[100px] bg-transparent flex justify-center items-center'>
            <h1 className='w-full h-full flex items-center justify-center Michroma-regular text-6xl font-extrabold text-white opacity-30 leading-none'>BEBIDAS</h1>
          </div>

          {itemsData.map((item: ItemData, index: number) => (
            <div
              key={`B-${item.id}`}
              className={`absolute inset-0 flex flex-col md:flex-row items-center justify-center transition-transform duration-500 ${transformClassB(index)}`}
            >
              {/* mobile info */}
              <div className={`flex flex-col items-center text-center md:items-end md:text-right justify-center gap-2 w-full md:w-[70%] lg:w-1/2 mt-0 xs:mt-8 md:mt-8 lg:mt-8 md:hidden `}>
                <h2 className="text-3xl md:text-5xl lg:text-7xl leading-[1em] font-poppins font-bold transition-transform duration-600 delay-450">{item.title}</h2>
                <p className="text-amber-400 text-sm md:text-base font-bold transition-transform duration-600 delay-350">{item.info}</p>
              </div>

              {/* image */}
              <div className="relative w-[90%] h-[300px] xs:w-1/2 xs:h-[300px] md:h-[500px] flex items-center justify-center max-w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 430px) 90vw, (max-width: 768px) 50vw, 50vw"
                  className={`object-cover xs:object-contain md:object-contain lg:object-contain transform transition-transform duration-700 delay-400 drop-shadow-[0_0_25px_rgba(0,0,0,0.5)] ${index !== activeB ? 'rotate-0' : '-rotate-15 transition-transform duration-600'}`}
                />
              </div>

              {/* content */}
              <div className="flex flex-col items-center text-center md:items-end md:text-right justify-center gap-3 md:gap-2 w-full md:w-[70%] lg:w-1/2 mt-4 xs:mt-8 md:mt-8 lg:mt-8">
                <div className="hidden md:block text-right">
                  <p className="text-amber-400 text-sm md:text-base font-bold transition-transform duration-600 delay-350">{item.info}</p>
                  <h2 className="text-3xl md:text-5xl lg:text-7xl leading-[1em] font-poppins font-bold transition-transform duration-600 delay-450">{item.title}</h2>
                </div>
                <p className="text-gray-300 text-xs md:text-sm lg:text-base text-center md:text-right max-w-sm md:max-w-md transition-transform duration-600 delay-500">{item.description}</p>
                <button className="border-2 border-indigo-800 rounded-full h-[35px] w-[120px] md:h-[45px] md:w-[150px] uppercase bg-[#beff1b] text-black px-4 py-1 cursor-pointer font-bold mt-4">
                  Comprar
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* nav buttons B */}
        <div className="hidden md:flex absolute w-full px-4 justify-between items-center top-1/2 -translate-y-1/2 z-10">
          <button onClick={handleClickLeftB} className="w-[40px] h-[40px] md:w-[50px] md:h-[50px] border-0 rounded-full cursor-pointer bg-[#beff1b] hover:bg-cyan-800 flex items-center justify-center p-2">
            <Image src='/assets/ui/arrow-white.png' alt="Seta esquerda" width={20} height={20} className="transform rotate-180"/>
          </button>
          <button onClick={handleClickRightB} className="w-[40px] h-[40px] md:w-[50px] md:h-[50px] border-0 rounded-full cursor-pointer bg-[#beff1b] hover:bg-cyan-800 flex items-center justify-center p-2">
            <Image src='/assets/ui/arrow-white.png' alt="Seta direita" width={20} height={20}/>
          </button>
        </div>

        {/* indicators B */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 md:gap-4">
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold">0{activeB + 1}</h3>
          <ul className="flex gap-2 md:gap-2.5">
            {itemsData.map((_, index: number) => (
              <li key={`indB-${index}`} className={`w-[40px] h-[5px] rounded-sm ${ index === activeB ? 'bg-gray-200' : 'bg-[#beff1b]' }`}></li>
            ))}
          </ul>
        </div>
      </section>

      {/* ======= SECTION C ======= */}
      <section
        className="relative h-[50vh] xs:h-screen md:h-screen lg:h-screen flex flex-col items-center justify-center text-white overflow-hidden p-0 xs:p-4 md:p-4 lg:p-4 bg-[url('/assets/banners/5.jpeg')] bg-cover bg-center"
        
      >
        <div 
          className="relative w-full max-w-7xl h-full top-0"
          onTouchStart={handleTouchStartC}
          onTouchEnd={handleTouchEndC}
        >
          <div className='md:hidden absolute left-0 right-0 mx-auto w-full max-w-full h-[100px] bg-transparent flex justify-center items-center'>
            <h1 className='w-full h-full flex items-center justify-center Michroma-regular text-6xl font-extrabold text-white opacity-30 leading-none'>PORÇÕES</h1>
          </div>

          
                
        </div>

        {/* nav buttons C */}
        <div className="hidden md:flex absolute w-full px-4 justify-between items-center top-1/2 -translate-y-1/2 z-10">
          <button onClick={handleClickLeftC} className="w-[40px] h-[40px] md:w-[50px] md:h-[50px] border-0 rounded-full cursor-pointer bg-[#beff1b] hover:bg-cyan-800 flex items-center justify-center p-2">
            <Image src='/assets/ui/arrow-white.png' alt="Seta esquerda" width={20} height={20} className="transform rotate-180"/>
          </button>
          <button onClick={handleClickRightC} className="w-[40px] h-[40px] md:w-[50px] md:h-[50px] border-0 rounded-full cursor-pointer bg-[#beff1b] hover:bg-cyan-800 flex items-center justify-center p-2">
            <Image src='/assets/ui/arrow-white.png' alt="Seta direita" width={20} height={20}/>
          </button>
        </div>

        {/* indicators C */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 md:gap-4">
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold">0{activeC + 1}</h3>
          <ul className="flex gap-2 md:gap-2.5">
            {itemsData.map((_, index: number) => (
              <li key={`indB-${index}`} className={`w-[40px] h-[5px] rounded-sm ${ index === activeC ? 'bg-gray-200' : 'bg-[#beff1b]' }`}></li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
