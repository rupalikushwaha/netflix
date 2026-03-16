import React, { useState } from 'react'
import Header from './Header';

const Login = () => {
  const [isSignInForm,setIsSignInForm]=useState(true);
  const toggleSignInForm=()=>{
  setIsSignInForm(!isSignInForm)
  }
  return (

    <div>
      <Header/>
       <div className='absolute'>
      <img src='https://occ-0-4994-2186.1.nflxso.net/dnm/api/v6/6AYY37jfdO6hpXcMjf9Yu5cnmO0/AAAABWMKtzOJ3nphUYORYdc67umdzwT-HRabdIGHjOHleUgaO3BWmh8y9dxQNckIJoEe18Tykw6d-Ce-tv8UR_tz6abHiXrJ0qmKCeRO.webp?r=938'/>
      </div>
      <form className='absolute bg-black p-12 w-3/12 my-36 mx-auto right-0 left-0 text-white bg-opacity-55'>
      <h1 className='font-bold text-2xl p-2 my-2'>{isSignInForm?"Sign In":"Sign Out"}</h1>
      {!isSignInForm &&
                (<input type='text' placeholder='Full Name' className='p-2 my-2 bg-gray-50'/>)

      }
        <input type='text' placeholder='Email address' className='p-2 my-2 bg-gray-50'/>
        <input type='password' placeholder='Password' className='p-2 my-2 bg-gray-50'/>
        <button className='bg-red-500 p-4 my-2 w-full rounded-lg cursor-pointer '>Sign In</button>
        <p className='py-4 cursor-pointer ' onClick={toggleSignInForm}>{isSignInForm?"New to Netflix?Sign Up Now":"Already Registered?Sign In now"}</p>
      </form>
      </div>
  )
}

export default Login;