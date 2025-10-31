import React from 'react'
import { FaTruckFast } from "react-icons/fa6";

const Footer = () => {
  return (
    <div>
      <footer className='bg-violet-600 text-white py-10 px-6'>
        <div className="max-w-7xl  grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-3">
              <FaTruckFast className='text-3xl font-extrabold text-white ' />
              <h2 className='text-2xl font-extrabold ms-3'>E Cart</h2>
            </div>
            <p className='text-sm leading-relaxed'>Designed and built with all the love in the world by the Luminar team with the help of our contributors.</p>
            <p className='text-sm mt-2'> Code licensed Luminar, docs CC BY 3.0. <br />Currently v5.3.2</p>
          </div>
          <div className='ms-40'>
            <h3 className='font-semibold text-xl mb-3'>Links</h3>
            <ul className='space-y-1'>
              <li><a href="#">Landing Page</a></li>
              <li><a href="#">Home Page</a></li>
              <li><a href="#">History Page</a></li>
            </ul>
          </div>
          <div className='ms-40'>
            <h3 className='font-semibold text-xl mb-3'>Guides</h3>
            <ul className='space-y-1'>
              <li><a href="https://react.dev/" target='_blank'>React</a></li>
              <li><a href="https://react-bootstrap.netlify.app/" target='_blank'>React Bootstrap</a></li>
              <li><a href="https://www.npmjs.com/package/react-router-dom" target='_blank'>React Router</a></li>
            </ul>
          </div>
          <div className='ms-40'>
            <h3 className='font-semibold text-xl mb-3'>Contact Us</h3>
            <div className='flex items-center mb-4'>
              <input type="text" placeholder='Enter Your Email Here..' className=' bg-white text-black rounded px-2 py-2' />
              <button className='cursor-pointer ms-3'><i className="fa-solid fa-arrow-right"></i></button>
            </div>
            <div className='flex space-x-4'>
              <a href="https://en.wikipedia.org/wiki/Twitter" target='_blank'><i className="fa-brands fa-twitter"></i></a>
              <a href="https://www.instagram.com/" target='_blank'><i className="fa-brands fa-instagram"></i></a>
              <a href="https://www.facebook.com/" target='_blank'><i className="fa-brands fa-facebook"></i></a>
              <a href="https://in.linkedin.com/" target='_blank'><i className="fa-brands fa-linkedin"></i></a>
              <a href="/" target='_blank'><i className="fa-brands fa-github"></i></a>
              <a href="/" target='_blank'><i className="fa-solid fa-phone"></i></a>
 </div>
          </div>
        </div>
        <div className='text-center mt-10'>
          Copyright &#169; July 2025 Batch, Media Player. Built with React.
        </div>
      </footer>
    </div>
  )
}

export default Footer