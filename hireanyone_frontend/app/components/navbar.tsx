"use client";

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react';

const Navbar = () => {
  const pathname = usePathname() || '/';

  
  interface Menu {
    name : string;
    path : string;
  }
  
  const menu = [
    {name : "Home", path : "/"},
    {name : "Jobs", path : "/Job"},
    {name : "Add Job", path : "/Add"}
  ] ;
  


  const linkClass = (href) =>
    pathname === href ? 'px-2 py-2 bg-blue-500 rounded-lg text-white' : 'px-2 py-2 rounded-lg ';


  const [open, setOpen] = useState(false)
  const ToggleSidebar = () =>
    setOpen(!open);
  const date: number  = new Date().getFullYear();


  return (
    <>
      <div className="fixed top-0 left-0 w-full px-2.5 py-3 shadow-lg bg-white">
        <div className="max-w-7xl flex justify-between items-center py-2 px-2.5 ">

          <div className="text-blue-500 text-2xl font-semibold">Scout</div>

          <button className="md:hidden text-gray-600 dark:text-white focus:outline-none ml-2 " onClick={ToggleSidebar}>
            <i className="bx bx-menu text-2xl font-bold"></i>
          </button>

          <ul className=' gap-3 md:flex hidden'>
            <li>
              <Link href={"/"} className={linkClass('/')}> Home</Link>
            </li>

            <li>
              <Link href={"/Job"} className={linkClass('/Job')}> Jobs</Link>
            </li>

            <li>
              <Link href={"/Add"} className={linkClass('/Add')}> Add Job</Link>
            </li>


          </ul>
        </div>
      </div>

      <aside>
       <div className={`fixed top-0 right-0 h-full w-75 bg-white text-blue-500 transform transition duration-300  z-40 ${open ? "translate-x-0" : "translate-full" } lg:hidden text-black`}>
          <div className="container px-3 flex flex-col">
            <div className="font-bold flex justify-between py-3 px-2 text-3xl">
              <p>Scout</p>
              <i className='bx bx-x text-black' onClick={ToggleSidebar}></i>
             </div>
            <hr className='mb-4' />
            <ul className='flex flex-col gap-2 p-3'>
              {menu.map((item) => (
                <li key={item.path}>
                  <Link  href={item.path} 
                  className={`p-2 rounded-lg ${pathname == item.path ? "bg-blue-500 text-white w-full" : ""}`}>{item.name}</Link>
                </li>
              ))}
            </ul>

            <div className="p-3 absolute bottom-3 w-100 flex flex-col gap-4">
              <hr />
              <p className='flex '>Scout &copy; <span>{date}</span></p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Navbar