import React from 'react'


const Navbar = () => {
  return (
     <div className='navbar flex bg-gray-100 gap-1 justify-between align-middle px-10 pt-3 text-1xl ' >
      <div className="logo  ">Flipkart</div>
      <ol className='bg-white-500 flex justify-start list-none decoration-amber-900 gap-5'>
        <a href="#" className='hover:text-blue-500'>New</a>
        <a href="#" className='hover:text-blue-500'>Men</a>
        <a href="#" className='hover:text-blue-500'>Women</a>
        <a href="#" className='hover:text-blue-500'>Kids</a>
        <a href="#" className='hover:text-blue-500'>Special Offers</a>
      </ol>
      <div className="kart  whitespace-nowrap flex">
        <div className="kartIcon"></div>
        <div className="order align-start">My Cart <br /><span className='text-[12px] text-gray-500 align-middle align-center line-clamp-[1px]'>3 items</span></div>
      </div>
      <div className="logs flex gap-5">
        <div className="signup">Sign Up</div>
        <div className="login">Log In</div>
      </div>
    </div>
  )
}

export default Navbar