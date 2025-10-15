import React from 'react'
import { Link } from 'react-router-dom'
import Register from '../components/Register'
import Login from '../components/Login'




const Home = () => {
  return (
    <div  className='pt-[170px] pr-[200px] pl-[10%]'>
    <div  className='ml-[35%]  p-10  w-[350px] shadow-lg place-items-center  shadow-black rounded-md'>
        
        <h1 className='justify-center text-2xl font-bold text-center text-purple-800 w-[350px]'>Welcome </h1>
        <div  className='flex justify-center gap-4 p-10 w-[350px]'>
          
        <Login/>
        <Register/> 
       </div>
    </div>
    </div>
  )
}

export default Home
