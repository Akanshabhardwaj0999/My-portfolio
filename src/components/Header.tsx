import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { CiMenuBurger } from "react-icons/ci";
import { IoCloseSharp } from "react-icons/io5";

export const Header: React.FC = () => {
  const [menu, setMenu] = useState(false);

  return (
    <>
    
    <div  className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-20">
      <header className="max-w-screen-2xl container mx-auto px-4 md:px-20 shadow-md h-20 fixed top-0 left-0 right-0  bg-white">
        <div className="flex justify-between items-center h-20">
          <div className="flex ">
            <img src="logo.png" alt="Logo" className="w-20 h-20" />
            <h1 className="font-bold text-xl cursor-pointer mt-3">
              Akansha Bhardwaj
              <p className="text-sm ">Frontend Developer</p>
            </h1>
          </div>
          <div>
            <ul className="hidden md:flex space-x-8 font-bold">
              <li><NavLink to="/" className="hover:scale-105 duration-200 cursor-pointer">Home</NavLink></li>
              <li><NavLink to="/about" className="hover:scale-105 duration-200 cursor-pointer">About</NavLink></li>
              <li><NavLink to="/skills" className="hover:scale-105 duration-200 cursor-pointer">Skills</NavLink></li>
              <li><NavLink to="/education" className="hover:scale-105 duration-200 cursor-pointer">Education</NavLink></li>
              <li><NavLink to="/contact" className="hover:scale-105 duration-200 cursor-pointer">Contact</NavLink></li>
            </ul>
            <div onClick={() => setMenu(!menu)} className="md:hidden">
              {menu ? <IoCloseSharp size={24} /> : <CiMenuBurger size={24} />}
            </div>
          </div>
        </div>
        {/* for mobile device */}
        {menu && (
          <div>
            <ul className="md:hidden flex flex-col items-center justify-center h-screen space-y-4">
              <li><NavLink to="/" className="hover:scale-105 duration-200 cursor-pointer">Home</NavLink></li>
              <li><NavLink to="/about" className="hover:scale-105 duration-200 cursor-pointer">About</NavLink></li>
              <li><NavLink to="/skills" className="hover:scale-105 duration-200 cursor-pointer">Skills</NavLink></li>
              <li><NavLink to="/education" className="hover:scale-105 duration-200 cursor-pointer">Education</NavLink></li>
              <li><NavLink to="/contact" className="hover:scale-105 duration-200 cursor-pointer">Contact</NavLink></li>
            </ul>
          </div>
        )}
      </header>
      </div>
    </>
  );
};

