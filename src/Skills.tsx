import React from "react";
import CircularProgressBar from './components/CircularProgressBar';


export const Skills:React.FC = () =>{
    return(
     <>
     <div className="max-w-[1000px] mx-auto p-4 flex flex-col justify-center w-full h-full">
        <div>
            <div>
                <h1 className="text-5xl py-4 font-bold text-center">My Skills</h1>
                <h1 className="text-3xl py-4 font-bold text-center text-teal-600">Technical Skills</h1>
                <p className=" text-center">These are the technologies I've worked with</p>
               
            </div>
        </div>
        <div className="w-full grid md:grid-cols-3 grid-cols-2 gap-4 text-center py-8">
            <div className="shadow-md shadow-black hover:scale-110 duration-500">
                <img  className="w-20 mx-auto  " src="html.jpeg" alt="html" />
                <p>HTML</p>
            </div>
            <div className="shadow-md shadow-black hover:scale-110 duration-500">
                <img  className="w-20 mx-auto  " src="css.png" alt="css" />
                <p>CSS</p>
            </div>
            <div className="shadow-md shadow-black hover:scale-110 duration-500">
                <img  className="w-20 mx-auto  " src="js.png" alt="javascript" />
                <p>Javascript</p>
            </div>
            <div className="shadow-md shadow-black hover:scale-110 duration-500">
                <img  className="w-20 mx-auto  " src="java.png" alt="java" />
                <p>Java</p>
            </div>
            <div className="shadow-md shadow-black hover:scale-110 duration-500">
                <img  className="w-20 mx-auto  " src="python.png" alt="python" />
                <p>Python</p>
            </div>
            <div className="shadow-md shadow-black hover:scale-110 duration-500">
                <img  className="w-20 mx-auto  " src="c.png" alt="c" />
                <p>C</p>
            </div>
            <div className="shadow-md shadow-black hover:scale-110 duration-500">
                <img  className="w-20 mx-auto  " src="ts.png" alt="typescript" />
                <p>Typescript</p>
            </div>
            <div className="shadow-md shadow-black hover:scale-110 duration-500">
                <img  className="w-20 mx-auto  " src="tailwind.webp" alt="tailwind" />
                <p>Tailwind CSS</p>
            </div>
            <div className="shadow-md shadow-black hover:scale-110 duration-500">
                <img  className="w-20 mx-auto  " src="react.png" alt="react" />
                <p>React</p>
            </div>
            <div className="shadow-md shadow-black hover:scale-110 duration-500">
                <img  className="w-20 mx-auto  " src="mysql.png" alt="mysql" />
                <p>MySql</p>
            </div>
        </div>
        <h1 className="text-3xl py-4 font-bold text-center text-teal-600">Professional Skills</h1>
        <div className="p-4 shadow-md shadow-black">
  <div className="mb-8">
    <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-4">
      <div className="w-full md:w-1/3 text-center">
        <CircularProgressBar progress={65} />
        <p className="mt-2 text-lg">Problem Solving</p>
      </div>
      <div className="w-full md:w-1/3 text-center">
        <CircularProgressBar progress={90} />
        <p className="mt-2 text-lg">Communication</p>
      </div>
      <div className="w-full md:w-1/3 text-center">
        <CircularProgressBar progress={85} />
        <p className="mt-2 text-lg">Teamwork</p>
      </div>
    </div>
  </div>
</div>



    </div>
    
     </>
    )
 }