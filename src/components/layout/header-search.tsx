export const HeaderSearch = () => {
    return(
        <input
            type='search'
            placeholder="Pesquise aqui..."
            className='w-full text-lg pl-12 pr-4 py-3 border border-gray-200 rounded-2xl outline bg-no-repeat bg-[16px_50%] bg-[size:24px]'
            style={{
                backgroundImage: 'url(/assets/ui/search.png)', 
            }}
        />
    )
}