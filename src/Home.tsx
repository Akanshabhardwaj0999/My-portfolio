import React from "react";
import { FaLinkedin } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { BsTelegram } from "react-icons/bs";
import { FaSquareXTwitter } from "react-icons/fa6";
import { ReactTyped,Typed } from "react-typed";
import { FaRegArrowAltCircleDown } from "react-icons/fa";
import { useNavigate } from "react-router-dom";


export const Home : React.FC = () => {
     
    const navigate = useNavigate();
    function handleAbout():void {
        navigate("/about");
    }

    const [typed,setTyped] = React.useState<Typed| undefined>()
   
   return(
    <>
   <div className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-20">
    <div className="flex flex-col md:flex-row">
    <div className="md:w-1/2 mt-12 md:mt-24 order-2 md:order-1">
    <span className="md:text-2xl">Welcom to my Portfolio</span>
    <h1 className="text-2xl md:text-5xl mt-2 font-bold"> Hi, I'm Akansha,</h1>
    <div className="flex space-x-1 text-2xl md:text-5xl mt-2 font-bold">
    <h1>a</h1>
    <ReactTyped className="text-orange-400 font-bold"
          typedRef={setTyped}
          strings={["Frontend Developer"]}
          typeSpeed={40}
          backSpeed={50}
          loop={true}
        />
    </div>
    <br/>

    <p className="text-sm md:text-md text-justify">I am currently in my final year at The Technological Institute of Textile and Sciences, Bhiwani, where I am pursuing a degree in Computer Science.</p>

    <br />
    {/* social media icons */}
  
        <div className="flex flex-col items-center md:flex-row justify-between space-y-6 md:space-y-0">
        <div className="space-y-2">
         <div className="mb-4">
            <button onClick={handleAbout} className="flex  items-center flex-row bg-blue-700 text-white justify-center rounded-full  w-32 h-8" >
                About me <FaRegArrowAltCircleDown className="ml-2 mt-1"/>
                </button>
           </div>
        <ul className="flex space-x-5">
        <li>
            <a href="www.linkedin.com/in/akanshabhardwaj1805" target="_blank"><FaLinkedin className="text-2xl cursor-pointer"/> </a>
        </li>
        <li>
            <a href="https://www.instagram.com/bhardwaj.akanshaa" target="_blank"><FaInstagramSquare className="text-2xl cursor-pointer"/></a>
        </li>
        <li>
            <a href="https://web.telegram.org/a/#6280436151" target="_blank"><BsTelegram className="text-2xl cursor-pointer"/></a>
        </li>
        <li>
            <a href="https://www.twitter.com/" target="_blank"><FaSquareXTwitter className="text-2xl cursor-pointer"/></a>
        </li>
        </ul>
     
        </div>
        </div>
    </div>
    <div className="md:w-1/2  md:ml-48 md:mt-14 mt-8 order-1 md:order-2">
    <img src="hello.png" className=" md:w-[450px]" alt="" />
    </div>
    </div>
   </div>
   <hr />
       
    </>
   )
}