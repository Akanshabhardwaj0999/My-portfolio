import axios from "axios";
import React from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import toast from 'react-hot-toast';

type Inputs = {
  name: string;
  email: string;
  message: string;
};

export const Contact: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>();

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const userinfo = {
      name: data.name,
      email: data.email,
      message: data.message
    }
    try {
      await axios.post("https://getform.io/f/bmdppwpa", userinfo);
      toast.success("your Message has been sent");
    } catch (error) {
      console.log(error);
      toast.error("Somthing went wrong");
      
    }
  };

  return (

    <div className="max-w-screen-2xl container mx-auto px-4 md:px-20">
      <h1 className="text-5xl font-bold text-center py-10 font-serif">Contact me</h1>
      <div className="text-center font-semibold font-serif">Please fill out the form below to contact me</div>
      <div className="flex flex-col items-center justify-center mt-6 ">
        <form 
        onSubmit={handleSubmit(onSubmit)} 
        className="bg-cyan-600 w-3/5 px-8 py-6">
          <div className="flex flex-col mb-4">
            <label className="block text-gray-700 font-semibold">Full Name</label>
            <input
              {...register("name", { required: true })}
              className="shadow appearance-none border rounded py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="name"
              name="name"
              type="text"
              placeholder="Your Name"
            />
            {errors.name && <span>This field is required</span>}
          </div>

          <div className="flex flex-col mb-4">
            <label className="block text-gray-700 font-semibold">Email Address</label>
            <input
              {...register("email", { required: true })}
              className="shadow appearance-none border rounded py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="email"
              name="email"
              type="email"
              placeholder="Your Email"
            />
            {errors.email && <span>This field is required</span>}
          </div>
          <div className="flex flex-col mb-4">
            <label className="block text-gray-700 font-semibold">Message</label>
            <textarea
              {...register("message", { required: true })}
              className="shadow appearance-none border rounded py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="message"
              name="message"
              placeholder="Type your message"
            />
            {errors.message && <span>This field is required</span>}
          </div>
          <button type="submit" className= " font-bold bg-slate-300 text-teal-900 rounded-xl px-3 py-2 hover:bg-slate-50 duration-300 shadow-lg shadow-slate-500">Send</button>
        </form>
      </div>
    </div>
  );
};
