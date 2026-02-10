import React from 'react'

export const Faqs = () => {
  return (
    <div className='p-20 bg-zinc-900 text-white' > 
    <div className='h-[70%] w-full flex flex-row'>

<div className=' w-[40%] h-full flex flex-col justify-end items-end pr-20'>
  <h4 className='text-7xl font-bold'>
    our<br/>
    Capabilities
  </h4>
</div>
<div className=' w-[60%] h-full flex flex-col justify-start items-center gap-5'>

{["Connected Packaging","Web &Mobile Apps Blockchain","UX &Ul design","Branding","Consulting"].map((item, index)=>(
          <a key={index} className={`text-lg capitalize font-semibold border-b-2 w-[80%] border-gray-500 '`}>{item}</a> 
        ))}
</div>
</div>
</div>
  )
}
