import React from 'react'
import Navbar from '../components/navbar'
import jobs from "@/public/jobs.json"
import Link from 'next/link'

const Job = () => {
  return (
    <>
    <Navbar/>
    <section className='mt-20'>
      <div className="p-5 mt-9">

        <p className='flex justify-center items-center font-bold text-3xl text-blue-500'>Browse Jobs</p>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-4  md:p-6">
              {jobs.map((item) => (
                <div className="px-5 py-4 rounded-lg bg-blue-100/40 flex flex-col gap-5 shadow-lg " key={item.id}>
                  <div className="flex gap-2 items-center">
                    <i className="bxr bx-location text-2xl text-gray-400/80"></i>
                    <p className="text-gray-400 text-sm">{item.location}</p>
                  </div>
                  
                  
                  <p className="text-xl font-semibold">{item.company}</p>
                  <hr className="text-blue-500/40"/>
                  <p className="mt-3">{item.description}</p>
                  <div className="flex justify-between items-center">
                    <div className="">
                      <div className=" flex gap-2 items-center ">
                        <i className="bxr bx-clock-5 text-gray-400/40 font-bold text-2xl"></i>
                        <p>{item.employmentType}</p>
                      </div>
                      <div className="flex gap-2 items-center">
                        <i className="bxr bx-dollar-circle text-gray-400/40 font-bold text-2xl"></i>
                        <p>{item.salary}</p>
                      </div>
                    </div>
                    
            <button className="bg-blue-400 text-white py-2 px-1.5 outline-none mt-5 w-25 rounded-lg">
                <Link href={`/Job/${item.id}`}>Read More</Link>
                
              </button>
                  </div>
                </div>


              ))}
          </div>


      </div>

    </section>
    </>
  )
}

export default Job