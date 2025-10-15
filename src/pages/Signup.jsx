import React from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {
  return (
    <div className='pt-[170px] pr-[200px] pl-[10%]'>
    <div  className='ml-[35%] p-10  w-[350px] shadow-lg place-items-center  shadow-black rounded-md'>
        <h1 className='p-5 text-2xl font-bold text-center text-purple-800'>Sign up</h1>
        <form action="#">
        <div className='flex flex-col items-center gap-4 '>
        <input type="text" placeholder='Email address'  className=' shadow-md shadow-black pl-3 border-[1px] border-black  rounded-xl' required/>
        <input type="password" placeholder='Enter password' className=' shadow-md shadow-black pl-3 border-[1px] border-black  rounded-xl'required/>
        <input type="password" placeholder='Confirm password' className=' shadow-md shadow-black pl-3 border-[1px] border-black  rounded-xl'required/>
        
        <button className='p-1 pl-3 pr-3 bg-purple-500 border rounded-full shadow-md shadow-black hover:bg-white'>Sign up</button>
       
       
      </div>
      </form>
      </div> 
    </div>
  )
}

export default Signup
