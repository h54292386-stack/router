import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Register() {
  const navigate = useNavigate()
    const GoToLogin = ()=>{
      navigate('/login')
    }

  return (
    <div className='h-[500px] w-[530px]  border p-5 ml-[360px]'>
       <div>
       <h1 className='text-4xl font-bold ml-[80px]'>_____Register_____</h1><br/>
      <p className='pl-15'>Create your account.It's free and only takes a minute.</p><br/>
      
      <div className='grid grid-cols-2 gap-4'>
      <input 
      type="text"
      placeholder="First Name"
      className='border p-2 rounded'
      />
       
      <input 
      type="text"
      placeholder="Last Name"
      className='border p-2 rounded'
      />
      </div>
      <br/>

      <input 
      type="text"
      placeholder="Email"
      className='border p-2 rounded w-[240px]'
      />
      <br/><br/>
      
      <input 
      type="text"
      placeholder="Password "
      className='border p-2 rounded w-[240px]'
      />
      <br/><br/>
  
      <input 
      type="text"
      placeholder="Confirm Password "
     className='border p-2 rounded w-[240px]'
      />
      <br/><br/>
      
  <div className='pl-20 '>
  <button onClick={GoToLogin} className=' bg-green-400 w-[350px] h-[50px] border-0 rounded '>Registration Now</button>
  </div>      

    </div>
    </div>
  )
}

