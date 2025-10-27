import React from 'react'
import Link from 'next/link'

const SignIn = () => {
  return (
    <>
     <div className="h-[100vh] w-[100vw] flex justify-center items-center p-5">
        <form action="" className="flex flex-col gap-5 shadow-2xl p-5 lg:min-w-[400px] rounded-lg " >
          <h1 className="flex justify-center font-bold text-blue-500 text-3xl">Welcome Back</h1>
         

          <div className="flex items-center">
            <i className="bx bx-envelope -right-3 text-2xl"></i>
            <input type="email"  placeholder="Enter email" className="border-b-1 w-80 border-black focus:outline-none p-2"/>
          </div>

          <div className="flex items-center">
            <i className="bx bx-lock text-2xl"></i>
            <input type="password"  placeholder="Enter password" className="border-b-1 w-80 border-black focus:outline-none p-2"/>
          </div>
          
          <div className=" flex justify-between">
            <div className="flex gap-2">
               <input type="checkbox" name="" id="" />
                <label htmlFor="">Remember me</label>
            </div>

            <p><a href="">Forgot password?</a></p>
         
          </div>

          <button className="bg-blue-600 text-white p-2 rounded-lg"> Sign In</button>
          <button className="border-1 border-black p-2 rounded-lg flex gap-2 items-center justify-center"><i className="bxl bx-google text-2xl"></i> <p>Sign in with google</p> </button>
          
        <div className=" flex justify-center gap-2">
          <p>Dont have an account?</p>
          <Link href={"/auth/signup"} className='text-blue-500'>Sign up</Link>
                
        </div>
        </form>
      </div>
      
    </>
  )
}

export default SignIn