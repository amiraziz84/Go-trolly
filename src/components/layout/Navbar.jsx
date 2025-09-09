import React from 'react'
import { Link } from 'react-router-dom'




const Navbar = () => {
  return (
    <nav className='w-full h-28 flex flex-col'>
        <div className='w-full bg-black h-14'>
            <div className=' h-full flex items-center justify-end  text-white px-4'>
                <button className='text-yellow-400 px-3 border-r border-amber-400'>SEARCH</button>
                <button className='text-yellow-400 px-3 border-r border-amber-400'>LOGIN</button>
                <button className='text-yellow-400 px-3 '>REGISTER</button>
            </div>

        </div>
        <div className='w-full bg-white h-14 items-center justify-end px-4'>
            <div className='h-full w-full flex items-center px-4 gap-16'>
                <Link to ='/'><img src="/logo.PNG" alt="logo" className='h-10 object-cover ' /></Link>
                <div className='flex w-full h-full items-center justify-end px-4'>
                <Link to ='/Flash' className='text-black px-3 text-full font-medium hover:bg-yellow-400'>FLASH SALE</Link>
                <Link to ='/Arivals' className='text-black px-3 text-full font-medium hover:bg-yellow-400'>NEW ARIVALS</Link>
                <Link to ='/Products' className='text-black px-3 text-full font-medium hover:bg-yellow-400'>PRODUCTS</Link>
                <Link to ='/Selling' className='text-black px-3 text-full font-medium hover:bg-yellow-400'>TOP SELLING</Link>
                <Link to ='/Audiosection' className='text-black px-3 text-full font-medium hover:bg-yellow-400'>AUDIO</Link>
                <Link to ='/Smartphone' className='text-black px-3 text-full font-medium hover:bg-yellow-400'>SMART PHONES</Link>
                <button className='text-black px-3 text-full font-medium hover:bg-yellow-400'>CHARGING AND POWER</button>
                <button className='text-black px-3 text-full font-medium hover:bg-yellow-400'>PROJECTS</button>
                </div>
            </div>

        </div>
        
      
    </nav>
    
  )
}

export default Navbar
