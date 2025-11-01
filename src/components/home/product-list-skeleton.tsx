export const ProductListSkeleton = () => {
    return (
        <div className="mt-9 p-4 md:p-10 ">
            <div className="bg-gray-600 rounded w-full h-9 mb-4 mx-auto animate-pulse"></div>
            <div className="bg-gray-600 rounded w-full h-50 mb-4 mx-auto animate-pulse"></div>
        </div>
    );
}