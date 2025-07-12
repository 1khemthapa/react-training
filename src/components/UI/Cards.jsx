import React from 'react'
import { useNavigate } from 'react-router-dom'

const Cards = ({title,description,image}) => {
    const navigate=useNavigate()
  return (
    <div className='grid gap-2 shadow-xl border-2 border-gray-300 justify-center '>
      <img  src={image} className=' h-74 w-full object-cover'/>
      <div className='p-4'>
        <h1 className='text-4xl font-semibold capitalize'>{title}</h1>
        <p>{description}</p>
      </div>
      <button onClick={()=>navigate(`/card/${title}`)} className='ml-50 border border-blue-400 w-fit text-blue-400 h-fit px-10 py-2 rounded-md cursor-pointer hover:bg-blue-500 hover:text-white '> Read more</button>
    </div>
  )
}

export default Cards
