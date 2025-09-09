import React from 'react'

const Footer = () => {
  return (
    <footer  className='bg-black py-12 '>
        <div className='container mx-auto px-12 text-white  '>
            <div className='flex justify-between '>
                <div>
                 <h2 className='text-3xl font-medium mb-4 flex'>SHOP GO TROLLY</h2>
                   <ul className='ml-6 mr-6 text-center'>
                    <li><a href="#">CHARGERS</a></li>
                    <li><a href="#">WIRE</a></li>
                    <li><a href="#">CABLES</a></li>
                    <li><a href="#">ACCESSORIES</a></li>
                    <li><a href="#">PARTS</a></li>
                    <li><a href="#">TERMS OF SERVICE</a></li>
                    <li><a href="#">REFUND POLICY</a></li>
                   </ul>
                </div>
              <div>
                <h2 className='text-3xl font-medium mb-4'>CHECK THIS OUT</h2>
                <ul className='ml-6 mr-6 text-center'>
                    <li><a href="#">CUSTOMER PICS</a></li>
                    <li><a href="#">REVIEWS</a></li>
                    <li><a href="#">TESTMONIALS</a></li>
                    <li><a href="#">PARTNERSHIPS</a></li>
                    <li><a href="#">ABOUT US</a></li>
                   </ul>
              </div>
               <div>
                 <h2 className='text-3xl font-medium mb-4'>CUSTOMER SERVICE</h2>
                    <ul className='ml-6 mr-6 text-center'>
                     <li><a href="#">ABOUT US</a></li>
                     <li><a href="#">CONTACT US</a></li>
                     <li><a href="#">WARRANTY</a></li>
                     <li><a href="#">SHIPPING</a></li>
                     <li><a href="#">RETURNS & EXCHANGES</a></li>
                     <li><a href="#">FAQ'S</a></li>
                    </ul>
              </div>
               <div>
                  <h2 className='text-3xl font-medium mb-4'>CONACT US</h2>
                    <p>CALL 000-987-433-668</p>
                    <p>Email: GOTROLLY@GMAIL.com</p>
              </div>

            </div>

        </div>
        <div className='w-full h-[1px] bg-white mt-20'></div>
        <div className='w-full uppercase bg-black'>
          <p className='text-white font-bold px-5'>All rights Reserved | 2023</p>
        </div>
            
    </footer>
  )
}

export default Footer
