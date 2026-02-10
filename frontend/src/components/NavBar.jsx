import React from 'react'

export const NavBar = () => {
  return (
    <div className='fixed z-[9] w-full px-10 py-5 flex justify-center items-center bg-zinc-900 text-white'>
      <div className='logo text-2xl font-bold pr-20'>
        logo
      </div>
      <div className='links flex gap-10 p-2 px-7 border-2 border-gray-500 rounded-3xl'>
        {["Connected Packaging","about","cases","crypto","blog","contact"].map((item, index)=>(
          <a key={index} className={`text-lg capitalize font-semibold }`}>{item}</a>
        ))}
      </div>
    </div>
  )
}
export default NavBar;