'use client'

import { Banner } from "@/types/banner";
import { useState, useRef, useEffect } from 'react';
import Link from "next/link";
import Image from "next/image";

type Props = {
    list: Banner[];
}

let bannerTimer: NodeJS.Timeout;
let bannerTime = 3000;

export const Banners = ({ list }: Props) => {
    const [currentImage, setCurrentImage] = useState(0);
    {/* ===== Trocar a Imagem ===== */}
    const nextImage = () => {
        setCurrentImage(currentImage => {
            if(currentImage + 1 >= list.length) {
                return 0;
            } else {
                return currentImage + 1;
            }
        });
    }

    const handleBannerClick = (index: number) => {
        setCurrentImage(index);
        clearInterval(bannerTimer);
        bannerTimer = setInterval(nextImage, bannerTime);
    }

    useEffect(() => {
        bannerTimer = setInterval(nextImage, bannerTime);
        return () => clearInterval(bannerTimer);
    }, []);

    return (
        <div>
            <div className="relative aspect-[3/1] flex justify-center items-center">
                {list.map((banner, index) => (
                    <Link 
                        key={index} 
                        href={banner.link} 
                        className="transition-all absolute inset-0" style={{ opacity: currentImage === index ? 1 : 0 }}
                    >
                        <Image
                            src={banner.image}
                            alt=''
                            fill
                            className="object-cover rounded-xl"
                        />
                    </Link>
                ))}
            </div>
            <div className="mt-4 flex justify-center items-center gap-4">
                {list.map((banner, index) => (
                    <div 
                        key={index} 
                        className="cursor-pointer size-4 bg-amber-500 rounded-full"
                        style={{ opacity: currentImage === index ? 1 : 0.3 }}
                        onClick={() => handleBannerClick(index)}
                    >
                    </div>
                ))}
            </div>
        </div>
    );
}