import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { searchProduct } from '../redux/slices/productSlice';

const Header = ({ insideHome }) => {
  const dispatch = useDispatch()
  const userWishlist = useSelector(state=>state.wishlistReducer)
  const userCart = useSelector(state=>state.cartReducer)
  return (
    <>
      <nav className='flex bg-violet-600 fixed w-full p-5 text-white'>
        <Link className='text-2xl font-bold' to={'/'}><i class="fa-solid fa-truck-fast me-1"></i>Daily Cart</Link>

        <ul className='flex-1 text-right'>
          {insideHome && <li className='list-none inline-block px-5'><input onChange={e=>dispatch(searchProduct(e.target.value.toLowerCase()))} style={{width:"300px"}} className='rounded p-2 bg-white text-black' placeholder='Search Products Here!!' type="text"/></li>}

          <li className='list-none inline-block px-5 text-xl'><Link to={'/wishlist'}><i class="fa-solid fa-heart text-red-600"></i>Wishlist <span className='bg-black text-white rounded px-1 py-0.5'>{userWishlist?.length}</span></Link></li>

          <li className='list-none inline-block px-5 text-xl'><Link to={'/cart'}><i class="fa-solid fa-cart-plus text-green-500"></i>Cart <span className='bg-black text-white rounded px-1 py-0.5'>{userCart?.length}</span></Link></li>

        </ul> 
      </nav>
    </>
  )
}

export default Header