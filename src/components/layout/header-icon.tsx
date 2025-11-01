import Image from "next/image";

type Props = {
    src: string;
    alt: string;
    selected?: boolean;
    srcSelected?: string;
}

export const HeaderIcon = ({src, alt, selected, srcSelected}: Props) => {
    return (
        <div className={`flex justify-center items-center size-12 border-2 border-gray-200 rounded-sm  ${selected ? 'bg-red-700' : 'hover:bg-gray-200'}`} >
            <Image 
                src={src}
                alt={alt}
                width={24}
                height={24}
                className="size-6"
            />
        </div>
    );
}