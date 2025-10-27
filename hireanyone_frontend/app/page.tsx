import Image from "next/image";
import Navbar from '../app/components/navbar'
import Link from "next/link";
import jobs from "../public/jobs.json"
import First from "@/public/young-african-american-business-man-sitting-his-office-desk-typing-computer-looking-117767107.jpg"
import Second from "@/public/View-of-cabin-office-scaled.webp"


export default function Home() {

  
  interface brief {
    id : number,
    class : string,
    title : string,
    description : string
  }
  const brief = [
    { id : 1,
       class : "bx bx-building text-3xl",
      title : "Talent Agency",
      description : "Connecting top talent with leading companies worldwide."
    },
    { id : 2,
      class : "bx bx-user-id-card text-3xl",
      title : "Portal Job",
      description : "Explore thousands of opportunities across various industries and locations."

    },
    { id: 3,
      class : "bx bx-people-diversity text-3xl",
      title : "Career Coaching",
      description : "Get expert guidance to enhance your skills and career prospect"
    },
    
  ]

  let work = jobs.slice(0,3); 

  return (
    <main className="z-1 ">
      <Navbar />
      <section className="mt-20 py-5 px-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">

            <div className="flex flex-col gap-3">
              <h3 className="uppercase  text-blue-500 font-bold ">Let's start your career's here </h3>


              <h1 className="text-3xl font-bold ">Lookin for a career change? Browse our job listing now!</h1>
              <p> Your next career opportunity is just a click away! Our job website connects talented professionals with top companies 
                and startups across various industries. Browse our extensive job listings, and apply to your dream job today!
                Whether you are looking for a career change or just starting out, we are here to help you find the perfect fit.
              </p>
              <button className="bg-blue-400 text-white py-2 px-1.5 outline-none mt-5 w-35 rounded-lg">
                <Link href={"/Job"}>Browse Jobs</Link>
                
              </button>
            </div>
            <Image 
            src={Second}
            alt="office"
            width={600}
            height={500}
            priority />

            
        </div>

        
        <div className="grid grid-cols-1 md:grid-col-3 lg:grid-cols-3 gap-5 mt-4 p-4">

           {brief.map((item) => (
            <div className="px-4 py-4 shadow-2xl flex flex-col bg-blue-100/30 justify-center items-center gap-5 rounded-lg hover:bg-blue-400 hover:text-white transition-transform transform duration-300 cursor-pointer " key={item.id} >
                <i className={item.class}></i>
                <p>{item.title}</p>
                <p className="flex justify-center items-center">{item.description}</p>


            </div>
            
            
          ))} 
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 px-3 py-4 gap-4 mt-9">
           <Image 
            src={First}
            alt="office"
            width={600}
            height={200}
            priority />
          <div className="flex flex-col gap-4">
            <p className="text-2xl font-semibold text-blue-500 uppercase">our service</p>
            <h2 className="text-3xl font-bold">Bridge for industrial and corperate develeopment</h2>
            <p>Our Job website connects talented professionals with top companies and startups across various industries. 
              We offer a comprehensive platform for job seekers to browse thousands of job listings, build their professional profile, and asses career resources. 
              Employers can post job openings, search for quailifed candidates and streamline their hiring processes.
              Our platform is designed to make job searching and hiring efficient, effective and successful.
            </p>

            <button className="bg-blue-400 text-white py-2 px-1.5 outline-none mt-5 w-35 rounded-lg">
                <Link href={"/Job"}>Discover More</Link>
                
            </button>
          </div>
        </div>

        <div className="mt-10">
          <p className="flex justify-center items-center font-semibold text-blue-500 uppercase text-3xl">our latest job listing</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 p-4">
              {work.map((item) => (
                <div className="px-5 py-4 rounded-lg bg-blue-100/40 flex flex-col gap-5 shadow-sm " key={item.id}>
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
          <div className="flex justify-end p-5">
              <button className="bg-blue-400 text-white py-2 px-1.5 outline-none mt-5 w-35 rounded-lg flex justify-center">
                <Link href={"/Job"}>Browse All Jobs</Link>  
              </button>
          </div>
             

        </div>


   </section>
     
    </main>
  );
}
