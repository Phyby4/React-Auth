import React from 'react'
import {Link} from 'react-router-dom'
import Registerlink from '../components/Registerlink'
import Resetpasswordlink from '../components/Resetpasswordlink'
import Passwordinput from '../components/passwordinput'



const Signin = () => {
  return (
    <div className='pt-[150px] pr-[200px] pl-[10%]'>
    <div className='ml-[35%]  p-10  w-[350px] shadow-lg place-items-center  shadow-black rounded-md'>
      
        <h1 className='p-5 text-2xl font-bold text-center text-purple-800'>Sign in</h1>
        <form action="#">
        <div className='flex flex-col items-center gap-4 '>
        <input type="text" placeholder='Email address' className=' shadow-md shadow-black pl-3 border-[1px] border-black  rounded-xl'required />
        <Passwordinput/>
        <p className='flex gap-2'>forgot password ? <Resetpasswordlink/></p>
        <button className='p-1 pl-3 pr-3 bg-purple-500 border rounded-full shadow-md shadow-black hover:bg-white' >Sign in</button>
        
        <p className='flex gap-2 '> Don't have an account ? <Registerlink/> </p>
       
      </div>
      </form>
    </div>
    </div>
  )
}

export default Signin