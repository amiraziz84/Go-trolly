import React from 'react'
import { GoDotFill } from "react-icons/go";
import { IoMdStar } from "react-icons/io";

const Home = () => {
  return (
    <div className='w-full h-full mt-[5px]'>
      <div className='w-full h-[500px] bg-[url(/bg-img.PNG)] bg-no-repeat bg-cover bg-center'>

      </div>
      <div className="p-5">
        <div className=" h-full flex items-center text-white px-4 font-semibold ">
          <button className="text-black px-3 border-r border-black uppercase">
            DAILY DEALS
          </button>
          <button className="text-black px-3 border-r border-black uppercase">
            flash sale
          </button>
          <button className="text-black px-3 uppercase">view more</button>
        </div>
        </div>
        <div className="w-full bg-black my-5 p-5 grid grid-cols-4 gap-4">
          <div className="h-[450px]">
            <img src="/img7.PNG" alt="product" className="w-full h-[370px] bg-cover"/>
            <div className="text-white leading-8 text-lg mb-2">
              Charger and power bank
            </div>
            <div className="text-white  flex justify-between leading-8 text-lg ">
              <div className="relative">
                <div className="line-through font-bold">RS 2300</div>
                <div className="absolute top-2 -right-[60px] text-[15px]">
                  RS 2300
                </div>
              </div>
              <div className=" px-2 py-1 bg-yellow-600 font-bold text-black">
                -23%
              </div>
            </div>
          </div>
          <div className="h-[450px]">
            <img
              src="/img8.PNG" alt="product"
              className="w-full h-[370px] bg-cover"
            />
            <div className="text-white leading-8 text-lg mb-2">
              Charger and power bank
            </div>
            <div className="text-white flex justify-between leading-8 text-lg ">
              <div className="relative">
                <div className="line-through font-bold">RS 2300</div>
                <div className="absolute top-2 -right-[60px] text-[15px]">
                  RS 2300
                </div>
              </div>
              <div className=" px-2 py-1 bg-yellow-600 font-bold text-black">
                -23%
              </div>
            </div>
          </div>
          <div className="h-[450px]">
            <img
              src="/img9.PNG"alt="product"
              className="w-full h-[370px] bg-cover"
            />
            <div className="text-white leading-8 text-lg mb-2">
              Charger and power bank
            </div>
            <div className="text-white flex justify-between leading-8 text-lg ">
              <div className="relative">
                <div className="line-through font-bold">RS 2300</div>
                <div className="absolute top-2 -right-[60px] text-[15px]">
                  RS 2300
                </div>
              </div>
              <div className=" px-2 py-1 bg-yellow-600 font-bold text-black">
                -23%
              </div>
            </div>
          </div>
          <div className="h-[450px]">
            <img
              src="/img10.PNG"alt="product"
              className="w-full h-[370px] bg-cover"
            />
            <div className="text-white leading-8 text-lg mb-2">
              Charger and power bank
            </div>
            <div className="text-white flex justify-between leading-8 text-lg ">
              <div className="relative">
                <div className="line-through font-bold">RS 2300</div>
                <div className="absolute top-2 -right-[60px] text-[15px]">
                  RS 2300
                </div>
              </div>
              <div className=" px-2 py-1 bg-yellow-600 font-bold text-black">
                -23%
              </div>
            </div>
          </div>
          </div>
          {/* create a new section  */}

          <div className='w-full bg-white'>
            <div className='w-full h-[30px] bg-white flex justify-center'>
              <GoDotFill className='text-amber-400'/>
              <GoDotFill />
              <GoDotFill />
              <GoDotFill />
              <GoDotFill />
            </div>
              <h2 className='text-xl font-bold text-center '>COSTUMER REVIEWS</h2>
              
          </div>
          <div className='w-full  my-5 p-5 grid grid-cols-3 gap-4 '>
                <div className='h-[130px]  flex gap-4 border-r-amber-600 border'>
                    <img src="/img11.PNG" alt="product"  className='p-3'/>
                    
                    <div className='w-full bg-white'>
                      <div className="text-black text-xl py-3 font-bold uppercase">
                        ayesha tahir
                      </div>
                       <div className='flex '>
                       <IoMdStar />
                       <IoMdStar />
                       <IoMdStar />
                       <IoMdStar />
                       <IoMdStar />
                       </div>
                      <div className='text-sm font-bold mt-2 '>
                        <p className=''>really satesfired. I just gor my order from go <br />trolly and i completely love it</p>
                      </div>

                    </div>
                    
                  </div>



                  <div className='h-[130px]  border-amber-400 flex gap-4 border-r-amber-600 border'>
                    <img src="/img12.PNG" alt="product"  className='p-3'/>
                    
                    <div className='w-full bg-white'>
                      <div className="text-black text-xl py-3 font-bold uppercase">
                       Ahmad raza
                      </div>
                       <div className='flex '>
                       <IoMdStar />
                       <IoMdStar />
                       <IoMdStar />
                       <IoMdStar />
                       <IoMdStar />
                       </div>
                      <div className='text-sm font-bold mt-2 '>
                        <p className=''>never unsatesfied . i will order one more as my mom needs one as well.</p>
                      </div>

                    </div>
                    
                  </div>




                  <div className='h-[130px]  border-amber-400 flex gap-4 border-r-amber-600 border'>
                    <img src="/img13.PNG" alt="product"  className='p-3'/>
                    
                    <div className='w-full bg-white'>
                      <div className="text-black text-xl py-3 font-bold uppercase">
                        Manzoor balti
                      </div>
                       <div className='flex '>
                       <IoMdStar />
                       <IoMdStar />
                       <IoMdStar />
                       <IoMdStar />
                       <IoMdStar />
                       </div>
                      <div className='text-sm font-bold mt-2 '>
                        <p className=''>The order was delivered today and it was nicely packed. The wire works great thanks go trolly.</p>
                      </div>

                    </div>
                    
                  </div>
                  
                  

              </div>
      
    </div>
  )
}

export default Home
