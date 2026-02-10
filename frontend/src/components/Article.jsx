import React from 'react'

export const Article = () => {
  return (
    <div className='w-full h-[50vh] p-8 justify-center items-center flex flex-col gap-10'>
    <h1 className='text-5xl font-bold '>article</h1>
    <div className='links flex gap-10 p-2 px-7 justify-center'>
  {[
    {
      title: "Nature",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore."
    },
    {
      title: "Technology",
      desc: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo."
    },
    {
      title: "Travel",
      desc: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla."
    }
  ].map((item, index) => (
    <div
      key={index}
      className="w-48 h-60 bg-gray-100 rounded-xl shadow-md p-4 flex flex-col justify-center text-center hover:shadow-lg transition"
    >
      <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
      <p className="text-sm text-gray-600">{item.desc}</p>
    </div>
  ))}
</div>

</div>
  )
}
