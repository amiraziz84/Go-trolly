import React from 'react'
import { GoDotFill } from "react-icons/go";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Selling = () => {
  return (
    <div className='w-full h-full'>
       <div className='w-full h-full '>
           <div className='w-full h-[400px]  bg-amber-300 flex'>
                 <div className=' w-full h-[400px] '>
                  <img src="/img52.PNG" alt="product" className='w-full h-[400px] ' />
                  </div>
                 
     
            </div>
        </div>



        <div className=' w-full h-full bg-white m-2'>
            <div className="w-full bg-amber-400 my-5 p-5 grid grid-cols-4 gap-4">
          <div className="h-[450px] bg-amber-400">
            <img src="/img53.PNG" alt="product" className="w-full h-[370px] border-2 border-amber-400 bg-cover"/>
            <div className="text-black leading-8  mb-2 text-lg font-bold uppercase px-2  mt-2">
            Sony camera with 3 lenses
            </div>
            <div className="text-black  flex font-bold leading-8 text-lg uppercase px-2">
           RS 354000
              
            </div>
          </div>



           <div className="h-[450px] bg-amber-400">
            <img src="/img54.PNG" alt="product" className="w-full h-[370px] border-2 border-amber-400 bg-cover"/>
            <div className="text-black leading-8  mb-2 text-lg font-bold uppercase px-2  mt-2">
               rado watch
            </div>
            <div className="text-black  flex font-bold leading-8 text-lg uppercase px-2">
               RS 55000
            </div>
          </div>



          <div className="h-[450px] bg-amber-400">
            <img src="/img55.PNG" alt="product" className="w-full h-[370px] border-2 border-amber-400 bg-cover"/>
            <div className="text-black leading-8  mb-2 text-lg font-bold uppercase px-2  mt-2">
               samsung gallexy phone
            </div>
            <div className="text-black  flex font-bold leading-8 text-lg uppercase px-2">
               RS 12200
            </div>
          </div>





          <div className="h-[450px] bg-amber-400">
            <img src="/img56.PNG" alt="product" className="w-full h-[370px] border-2 border-amber-400 bg-cover"/>
            <div className="text-black leading-8  mb-2 text-lg font-bold uppercase px-2  mt-2">
               Original oppo cable
            </div>
            <div className="text-black  flex font-bold leading-8 text-lg uppercase px-2">
               RS 6500
            </div>
          </div>


          </div>
        </div> 



        <div className='w-full h-full'>
            <div className='w-full text-black bg-white text-center mt-10 font-bold uppercase'>
              Last chance to buy
            </div>

            <div className='className="w-full bg-black my-5 p-5 grid grid-cols-4 gap-4'>
                <div className="h-[450px]">
            <img src="/img7.PNG" alt="product" className="w-full h-[370px] bg-cover"/>
            <div className="text-white leading-8 text-lg mb-2">
              Charger and power bank
            </div>
            <div className="text-white  flex justify-between leading-8 text-lg ">
              <div className="relative">
                <div className="line-through font-bold">RS 2300</div>
                <div className="absolute top-2 -right-[60px] text-[15px]">
                  RS 2000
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
             CHARGING AND DATA CABLE
            </div>
            <div className="text-white flex justify-between leading-8 text-lg ">
              <div className="relative">
                <div className="line-through font-bold">RS 1500</div>
                <div className="absolute top-2 -right-[60px] text-[15px]">
                  RS 1460
                </div>
              </div>
              <div className=" px-2 py-1 bg-yellow-600 font-bold text-black">
                -10%
              </div>
            </div>
          </div>




          <div className="h-[450px]">
            <img
              src="/img9.PNG"alt="product"
              className="w-full h-[370px] bg-cover"
            />
            <div className="text-white leading-8 text-lg mb-2">
              MINIMAL PHONE CASE
            </div>
            <div className="text-white flex justify-between leading-8 text-lg ">
              <div className="relative">
                <div className="line-through font-bold">RS 1200</div>
                <div className="absolute top-2 -right-[60px] text-[15px]">
                  RS 1150
                </div>
              </div>
              <div className=" px-2 py-1 bg-yellow-600 font-bold text-black">
                -15%
              </div>
            </div>
          </div>




          <div className="h-[450px]">
            <img
              src="/img10.PNG"alt="product"
              className="w-full h-[370px] bg-cover"
            />
            <div className="text-white leading-8 text-lg mb-2">
              CABLES
            </div>
            <div className="text-white flex justify-between leading-8 text-lg ">
              <div className="relative">
                <div className="line-through font-bold">RS 3500</div>
                <div className="absolute top-2 -right-[60px] text-[15px]">
                  RS 3450
                </div>
              </div>
              <div className=" px-2 py-1 bg-yellow-600 font-bold text-black">
                -10%
              </div>
            </div>
          </div>





            </div>
        </div>


        <div className='w-full h-full'>
          <div className='w-full bg-white text-black justify-center flex  '>
           <GoDotFill className='text-amber-400 '/>
           <GoDotFill />
           <GoDotFill />
           <GoDotFill />
           <GoDotFill />
         </div>
            <div className='w-full text-black bg-white text-center mt-5 mb-5 font-bold uppercase'>
             shop by categories
            </div>


        </div>
        
                    {/* carousel */}

        <div className="w-full ">
      <Swiper modules={[Navigation, Pagination, Autoplay]} spaceBetween={30} slidesPerView={1} navigation pagination={{ clickable: true }} autoplay={{ delay: 3000 }} loop={true} className=" absolute border-2 border-amber-400 shadow-lg">
        <SwiperSlide className='absalote'>
          <img src="/img57.PNG" alt="Slide 1" className="w-full h-[400px] object-cover" />
        </SwiperSlide>
        <SwiperSlide className='absalote'>
          <img src="/img58.PNG" alt="Slide 2" className="w-full h-[400px] object-cover" />
        </SwiperSlide>
        <SwiperSlide className='absalote'>
          <img src="/img59.PNG" alt="Slide 3" className="w-full h-[400px] object-cover" />
        </SwiperSlide>
      </Swiper>
    </div>
  



        




    </div>
  )
}

export default Selling
