import React from 'react'

export const Images = () => {
  return (
    <div className='w-full h-[50vh] p-8 justify-center items-center flex flex-col gap-10'>
        <h1 className='text-5xl font-bold '>TRUSTED BY GLOBAL BRANDS</h1>
<div className='links flex gap-10 p-2 px-7 justify-center  '>
  {[
    "https://source.unsplash.com/100x100/?nature",
    "https://source.unsplash.com/100x100/?technology",
    "https://source.unsplash.com/100x100/?travel"
  ].map((src, index) => (
    <div key={index} className="w-48 h-60 bg-red-200">
      <img
        src={src}
        alt={`unsplash-${index}`}
        className="w-full h-full object-cover rounded-lg"
      />
    </div>
  ))}
</div>
    </div>
  )
}
