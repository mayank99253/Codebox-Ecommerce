import { Loader } from 'lucide-react'
import React from 'react'

const ForgetPasswordLoader = () => {
 return (
        <div className="flex items-center justify-center text-white flex-col min-h-screen bg-[#0C0906]">
            <Loader className='animate-spin h-12 w-12' />
        </div>
    )
}

export default ForgetPasswordLoader