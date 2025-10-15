import React , {useState} from 'react'
import { Link } from 'react-router-dom'
function Passwordinput() {
    const[showPassword , setShowPassword]=useState(false)
    const togglePasswordVisibilitity=()=>{
        setShowPassword(!showPassword)
    }
  return (
    <div>
      <input type={showPassword?'text':'password'} placeholder='Password' className='shadow-md shadow-black pl-3 border-[1px] border-black rounded-xl'required/>
      <span
      style={{
        position: 'absolute',
        top: '50%',
        right: '10px',
        transform: 'translateY(-50%)',
        cursor: 'pointer',
      }}onClick={()=> setShowPassword(!showPassword)}>{showPassword?'':''}</span>
    </div>
  )
}

export default Passwordinput
