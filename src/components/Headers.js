import React from 'react'
import 'primeicons/primeicons.css';
import ThemeToggle from './themeToggle';

const Headers = () => {
    return (
        <div className='border-b hidden sm:block border-text/10 w-full '>
            <div className=' py-4  max-w-7xl mx-auto '>
                <div className='flex justify-between items-center'>
                    
                        <div className='flex space-x-2 pl-5'>
                            <i className="pi pi-facebook header_icon" ></i>
                            <i className="pi pi-whatsapp  header_icon" ></i>
                            <i className="pi pi-at header_icon" ></i>
                        </div>
                        <div className='uppercase text-sm '>
                        <span className="font-bold">free shiping</span>
                        this week oder over-7000fcfa
                        </div>
                        <div className='flex pr-5 space-x-3 items-center'>
                            <ThemeToggle/>
                            <select name='language' id='language' className='bg-transparent text-sm border border-text/10 rounded-md p-2 hover:border-text/20 transition-colors duration-300 text-text/50'>
                                <option value='english'>EN</option>
                                <option value='francais'>FR</option>
                            </select>
                        </div>
                        
                    </div>
                </div>
            </div>

        
    )
}

export default Headers
