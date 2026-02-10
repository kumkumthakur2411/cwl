import React from 'react'

export const Marquee = () => {
  return (

        <div className=' w-full h-20 bg-red-200  p-16 pl-48 justify-center items-center'>
<div className='links flex gap-10 p-2 px-7 '>
{["LEGO","MERCEDES-BENZ","PANDORA","TETRAA PAK","VODAFONE","AADIDAS"].map((item, index)=>(
          <a key={index} className={`text-2xl capitalize font-bold  border-gray-500  gap-5p-10'`}>{item}</a> 
        ))}
</div>

</div>

  )
}
