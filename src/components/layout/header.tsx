"use client"
import Image from "next/image"
import Link from "next/link"
import { HeaderIcon } from "./header-icon"
import { useState, useRef } from 'react';
import { HeaderSearch } from "./header-search";

type MenuItem = {
    label: string;
    href: string;
}

export function Header() {
    const menu: MenuItem[] = [
        {label: 'Entrar', href: '/entrar'},
        {label: 'Sobre Nós', href: '/sobre'},
    ];

    const [menuOpened, setMenuOpened] = useState(false);

    return(
        <header className=" items-center justify-around bg-transparent">
            <div className="flex w-[100vw] max-w-6xl h-100px p-4 mx-auto justify-between items-center">
                <div className="w-32">
                    <Link href={'/'}>
                        <Image src='/assets/ui/logo.png' alt='Logo' width={100} height={100}/>
                    </Link>
                </div>
                <div className="flex-1">
                    <div className="w-full hidden md:flex items-center px-6 gap-4">
                        <div className="flex-1 ">
                            <ul className="flex gap-10 font-medium text-gray-200 ">
                                {menu.map(item => (
                                    <li key={item.label}>
                                        <Link key={item.label} href={item.href}>
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="w-80">
                            <HeaderSearch/>
                        </div>
                    </div>
                </div>
                <nav className="flex gap-4 md:gap-6">
                    <Link href={'/my-orders'}>
                        <HeaderIcon src="/assets/ui/user-line-white.png" alt="Perfil"/>
                    </Link>
                    <Link href={'/cart'}>
                        <HeaderIcon src="/assets/ui/shopping-bag-4-line.png" alt="Carrinho"/>
                    </Link>
                    <div className="md:hidden" onClick={() => setMenuOpened(!menuOpened)}>
                        <HeaderIcon 
                            src="/assets/ui/menu-line-white.png" 
                            alt="Menu" 
                            selected={menuOpened} 
                            srcSelected='/assets/ui/menu-line-black.png'/>
                    </div>
                </nav>
            </div>
            {menuOpened &&
                <div className="md:hidden pb-4">
                    {menu.map(item => (
                        <Link key={item.label} href={item.href}>
                            <div className="flex justify-between items-center p-6 border-b border-gray-200">
                                <div>{item.label}</div>
                                <div>
                                    <Image src={'/assets/ui/arrow-white.png'} alt="Seta" width={24} height={24} className="transform rotate-180"/>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            }
            <div className="md:hidden p-4 pt-0">
                <HeaderSearch/>
            </div>
        </header>
    )
}