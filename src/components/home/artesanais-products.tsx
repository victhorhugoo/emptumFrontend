"use client"

import { useState, useRef } from 'react';
import { Product } from '@/types/product';
import Image from "next/image"

type Props = {
    list: Product[];
}

export const ArtesaisProducts = ({ list }: Props) => {
    /* === State & refs para a SECTION A === */
    const [activeA, setActiveA] = useState(0);
    const touchStartA = useRef(0);

    if (!list || list.length === 0) return null;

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
    setActiveA(prev => (prev === 0 ? list.length - 1 : prev - 1));
    };
    const handleClickRightA = () => {
    setActiveA(prev => (prev === list.length - 1 ? 0 : prev + 1));
    };
    const transformClassA = (index: number) => {
    if (index === activeA) return 'translate-x-0';
    if (index < activeA) return '-translate-x-[100vw]';
    return 'translate-x-[100vw]';
    };
    const backgroundStyleA = { backgroundImage: list[activeA].bg };

    return (
        <div
            className="relative h-[60vh] md:h-screen lg:h-screen flex flex-col items-center justify-center text-white overflow-hidden p-0 xs:p-4 md:p-4 lg:p-4 bg-[url('/assets/banners/3.jpeg')] bg-cover bg-center" 
            >
            <div
                className="relative w-full max-w-7xl md:m-0 lg:m-8 h-full top-0 bg-black/60 md:bg-transparent lg:bg-transparent"
                onTouchStart={handleTouchStartA}
                onTouchEnd={handleTouchEndA}
            >
                {list.map((item: Product, index: number) => (
                <div
                    key={`A-${item.id}`}
                    className={`absolute inset-0 flex flex-col md:flex-row items-center justify-center transition-transform duration-500 overflow-hidden ${transformClassA(index)}`}
                >
                    {/* mobile info */}
                    <div className={`flex flex-col items-center text-center md:items-end md:text-right justify-center gap-2 w-full md:w-[70%] lg:w-1/2 mt-0 xs:mt-8 md:mt-8 lg:mt-8 md:hidden ${transformClassA(index)}`}>
                    <h2 className={`${transformClassA(index) ? 'text-3xl md:text-5xl lg:text-7xl leading-[1em] font-poppins font-bold transition-transform duration-600 delay-450 text-amber-500' : 'transition-transform duration-600'} ${transformClassA(index)} ${index === activeA ? "text-amber-500" : "text-transparent"} `}>{item.title}</h2>
    
                    <p className={`${transformClassA(index) ? 'text-amber-300 text-sm md:text-base font-bold transition-transform duration-600 delay-350' : 'transition-transform duration-600'} ${transformClassA(index)} ${index === activeA ? "text-amber-300" : "text-transparent"} `}>
                        {item.info}
                    </p>
                    <p className={`${transformClassA(index) ? 'text-gray-300 text-xs md:text-sm lg:text-base text-center md:text-right max-w-sm md:max-w-md transition-transform duration-600 delay-500' : 'transition-transform duration-600'} ${transformClassA(index)} ${index === activeA ? "text-gray-300" : "text-transparent"} `}>{item.description}</p>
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
                    <div className={`flex flex-col items-center text-center md:items-end md:text-right justify-center gap-3 md:gap-2 w-full md:w-[70%] lg:w-1/2 mt-4 xs:mt-8 md:mt-8 lg:mt-8 lg:pr-14 ${transformClassA(index)}`}>
                    <div className="hidden md:block text-right">
                        <p className={`${transformClassA(index) ? 'text-amber-400 text-sm md:text-base font-bold transition-transform duration-500 delay-1050' : 'transition-transform duration-500'} ${transformClassA(index)}${index === activeA ? "text-amber-400" : "text-transparent"}`}>{item.info}</p>
    
                        <h2 className={`${transformClassA(index) ? 'text-3xl md:text-5xl lg:text-7xl leading-[1em] font-poppins font-bold transition-transform duration-600 delay-450' : 'transition-transform duration-600'} ${transformClassA(index)} ${index === activeA ? "text-gray-200" : "text-transparent"} `}>{item.title}</h2>
                        <p className={`${transformClassA(index) ? ' text-gray-300 text-xs md:text-sm lg:text-base text-center md:text-right max-w-sm md:max-w-md transition-transform duration-600 delay-500' : 'transition-transform duration-600'} ${transformClassA(index)} ${index === activeA ? "text-gray-300" : "text-transparent"} `}>{item.description}</p>
                    </div>
                    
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
                {list.map((_, index: number) => (
                    <li key={`indA-${index}`} className={`w-[40px] h-[5px] rounded-sm ${ index === activeA ? 'bg-gray-200' : 'bg-[#beff1b]' }`}></li>
                ))}
                </ul>
            </div>
        </div>
    );
}