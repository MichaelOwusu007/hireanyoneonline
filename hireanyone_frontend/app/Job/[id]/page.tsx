import React from 'react'
import jobs from "@/public/jobs.json"
import { notFound } from 'next/navigation'
import Link from 'next/link'
interface Props {
  params: {
    id: string
  }
}

interface Work {
  id: number;
  title: string;
  company: string;
  location: string;
  employmentType: string;
  email : string;
  phone : string;
  salary: string;
  experienceLevel: string;
  description: string;
  requirements: string[];
  perks: string[];
}

export default async function Details({ params }: Props) {
  const id = parseInt(params.id, 10)
  if (Number.isNaN(id)) return notFound()

  const job = (jobs as Work[]).find((j) => j.id === id)
  if (!job) return notFound()

  return (
    <>
    <div className="mt-6">

    <Link href= {"/Job"} className='mt-10 p-4 text-blue-300'>⬅  Back To Jobs</Link>
    </div>
    <div className="mt-15 p-3 grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-6">
      <div className="p-5 shadow-lg rounded-lg flex flex-col gap-4">
          <div className=" flex gap-2 items-center ">
            <i className="bxr bx-clock-5 text-gray-400/40 font-bold text-2xl"></i>
            <p className='text-gray-400'>{job.employmentType}</p>
          </div>
          <h1 className='text-2xl text-blue-400 font-semibold'>{job.title}</h1>

          <div className="flex gap-2 items-center">
            <i className="bxr bx-location text-2xl text-gray-400/80"></i>
            <p className="text-gray-400 text-sm">{job.location}</p>
          </div>

      </div>
      
      <div className="shadow-lg flex flex-col gap-3  p-3  col-span-1 row-span-2 rounded-lg">
        <p className='text-blue-500 text-xl font-semibold'>{job.company}</p>
        <p>Email: {job.email}</p>
        <p>Contact : {job.phone}</p>
        <p className=' text-blue-500 font-semibold'>Requirements</p>

        <ul className="list-none pl-5">
          {job.requirements.map((r, i) => <li key={i}>{r}</li>)}
        </ul>

        <p className=' text-blue-500 font-semibold'>Benefits</p>

        <ul className="list-none pl-5">
          {job.perks.map((r, i) => <li key={i}>{r}</li>)}
        </ul>



      </div>



      <div className="p-5 flex flex-col gap-3 rounded-lg shadow-lg ">
        <h3 className='text-blue-400 text-xl font-semibold' >Job Description</h3>
        <p>{job.description}</p>
        <p className='text-blue-400 font-semibold text-xl'>Salary</p>
        <p>{job.salary}</p>


      </div>

    </div>
     <div className="flex justify-end">

      <div className="p-5">
        <p className="font-bold"></p>        

      </div>

     </div>
    </>
  )
}

