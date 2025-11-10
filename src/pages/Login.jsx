import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
    const navigate = useNavigate()
        const GoToHome = ()=>{
            navigate('/home')
        }
    
  return (
   <div className="p-4 h-[400px] w-[450px] border mt-[100px] ml-[400px]">
    <h1 className='text-4xl font-bold ml-[80px]'>Account Login</h1>
    <div className='pt-10 pl-10'>
        <input 
        type='text'
        placeholder='Username'
        className='border p-2 rounded w-[330px]'
        />
    </div>
    <div className='pt-10 pl-10'>
        <input 
        type='text'
        placeholder='Password'
        className='border p-2 rounded w-[330px]'
        />
    </div>
    <div className='pt-[70px] pl-30'>
      <button onClick={GoToHome} className="bg-green-600 w-[150px] h-[50px] rounded-lg  ">
        Login
      </button>
      </div>
    </div>
  )
}
