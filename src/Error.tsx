import React from "react";
import { useNavigate } from "react-router-dom";

export const Error : React.FC = () => {
   const navigate = useNavigate();
   function gotoHome():void {
       navigate("/");

   }
 return (
    <>
    <h1 className="text-9xl text-center mt-40 font-bold text-fuchsia-400"> Oops!</h1>
    <h1 className="text-center mt-5 font-bold text-3xl">404 - PAGE NOTE FOUND</h1>
    <p className="text-center mt-5">This page you are looking for might have been removed had its name changed or is temporarily unavailable</p>
    <div className="text-center mt-7 ">
    <button onClick={gotoHome} className="bg-cyan-400 text-white rounded-full w-44 h-12">GO TO HOMEPAGE</button>
    </div>
    </>
 )
}
