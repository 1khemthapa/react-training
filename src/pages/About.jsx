import React from 'react'
import Banner from '../components/UI/Banner'

import { useNavigate } from 'react-router-dom'

const About = () => {
    const Navigate=useNavigate()
  return (
    <div>
    
    <button className='bg-blue-500 text-white rounded ml-5' onClick={()=>{
        Navigate("/")
      }}>
        go to home
    </button>
    </div>
  )
}

export default About