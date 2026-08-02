import { Loader } from 'lucide-react'

const ProductLoader = () => {
    return (
        <div className="flex items-center justify-center flex-col min-h-screen">
            <Loader className='animate-spin h-12 w-12' />
            <div className="text-center ">
                <p className="text-sm text-slate-500">Loading products...</p>
            </div>
        </div>
    )
}

export default ProductLoader