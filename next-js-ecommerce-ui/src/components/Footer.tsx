'use client'

import Image from 'next/image'
import Link from 'next/link'
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedin, FaPinterest, FaMapMarkerAlt } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="pt-10 bg-[#F9FAFB] text-gray-800 dark:bg-black">
     
      <div className="bg-[#E0F1EB] py-10 px-4 md:px-16 dark:bg-[#16292A] ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
         
          <div className="flex items-center gap-4 w-full md:w-1/2">
            <Image
              src="/images/envelope.svg"
              alt="Newsletter"
              width={100}
              height={100}
              className="w-28 h-auto"
            />
            <div className=''>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Join Us!</h2>
              <p className="text-sm text-gray-600 dark:text-white">
                Subscribe to our weekly newsletter and be a part of our journey to self discovery and love.
              </p>
            </div>
          </div>
          
        <form className="w-full md:w-1/2 max-w-xl flex flex-wrap sm:flex-nowrap gap-3">
  <input
    type="email"
    placeholder="Your Email"
    className="flex-1 min-w-0 px-4 py-3 border border-gray-300 rounded-md focus:outline-none bg-white"
    required
  />
  <button
    type="submit"
    className="px-5 py-3 rounded-md bg-green-600 text-white hover:bg-green-700 transition-colors w-full sm:w-auto"
  >
    Subscribe
  </button>
</form>


        </div>
      </div>

   
      <div className="max-w-7xl mx-auto py-12 px-4 md:px-16 grid lg:grid-cols-3 gap-10 items-center justify-center md:place-items-center sm:place-items-center">

       
        <div>
          <div className="flex items-center gap-2 mb-4 ">
            <Image src="/images/logo.png" alt="Logo" width={150} height={150} />
            
          </div>
          <p className="text-sm text-gray-600 mb-4 dark:text-white">
            Connect with our social media and other sites to keep up to date
          </p>
          <div className="flex items-center gap-4 text-green-600 text-xl dark:text-white">
            <FaInstagram />
            <FaFacebookF />
            <FaTwitter />
            <FaLinkedin />
            <FaPinterest />
          </div>
          <div className="flex ">
            <Image src="/images/google play.png" alt="Google Play" width={120} height={40} />
            <Image src="/images/app store.svg" alt="App Store" width={120} height={40} />
          </div>
        </div>

        
        <div className="lg:col-span-2 ">
          <div className="bg-[#E0F1EB] rounded-xl p-6 grid md:grid-cols-4 gap-6 text-sm dark:bg-[#0A161C] dark:text-white justify-center items-center">
           
            <div className="space-y-3 col-span-1  flex-col items-center">
              <p>Become a Vendor owner</p>
              <p>Become a delivery man</p>
              <p>Help & Support</p>
              <p>About Us</p>
              <p>Track Order</p>
            </div>

           
            <div className="space-y-2 flex flex-col items-center">
              <div className=" items-center gap-2">
                {/* <BsFillSendFill className="text-green-600 text-lg" /> */}
                <Image src="/images/mail.svg" alt="App Store" width={50} height={40} />
                <p className="font-semibold">Send Us Mails</p>
              </div>
              <p className="text-gray-600 ml-6 dark:text-gray-400">support@6amtech.com</p>
            </div>

            
            <div className="space-y-2 flex flex-col items-center">
              <div className=" items-center gap-2">
                {/* <BsFillTelephoneFill className="text-green-600 text-lg" /> */}
                <Image src="/images/phone.svg" alt="App Store" width={50} height={40} />
                <p className="font-semibold">Contact Us</p>
              </div>
              <p className="text-gray-600 dark:text-gray-400">01700000000</p>
            </div>

            
        
            <div className="space-y-2 flex flex-col items-center">
              <div className=" items-center gap-2">
                {/* <FaMapMarkerAlt className="text-green-600 text-lg" /> */}
                <Image src="/images/find.svg" alt="App Store" width={50} height={40} />
                <p className="font-semibold">Find Us Here</p>
              </div>
              <p className="text-gray-600 dark:text-gray-400">Rupayan Millennium</p>
            </div>
          </div>
        </div>
      </div>

      
      <div className=" py-6 px-4 md:px-16 text-sm text-gray-600 text-center dark:bg-[#0A161C] dark:text-white">
        <p className="mb-2">2021–2023 6amMart.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="#">Terms & Conditions</Link>
          <Link href="#">Privacy Policy</Link>
          <Link href="#">Refund Policy</Link>
          <Link href="#">Cancellation Policy</Link>
          <Link href="#">Shipping Policy</Link>
        </div>
      </div>
    </footer>
  )
}
