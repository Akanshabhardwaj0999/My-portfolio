import React from "react";

export const About: React.FC = () => {
    return (
        <>
            <div className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-20">
                <div className="flex flex-col md:flex-row">
                    <div className="md:w-1/2 mt-12 md:mt-24 order-2 md:order-1">
                        <span className="md:text-7xl font-bold">👋 Hi there,</span>
                        <h1 className="text-2xl md:text-4xl mt-2 font-bold ml-2 md:ml-32">It's nice to meet you.</h1>
                        <p className="mt-16">Hi, my name is Akansha, and I live in Bhiwani. I'm currently a final year college student at the <span className="text-red-600">Technological Institute of Textile and Sciences</span> in Bhiwani, studying <span className="text-fuchsia-500">Computer Science</span>.</p>
                        <p className="mt-3">I have a strong commitment to excellence and a passion for technology. In school, I scored 91.6% in my 10th grade and 97% in my 12th grade. In college, I've maintained an 81.3% average up to my 5th semester.</p>
                        <p className="mt-3">Besides my studies, I love solving problems and constantly improving my skills. I enjoy drawing and dancing, which help me stay creative and balanced. With my dedication to learning and my diverse interests, I aim to make a significant impact in the field of computer science.</p>
                        <p className="mt-3">Thank you for visiting my portfolio!</p>
                        <p className="mt-20"> Feel free to explore my projects and get in touch if you'd like to discuss technology or education. You can reach me at <a href="mailto:akanshabhardwaj2004@gmail.com" className="text-blue-500">akanshabhardwaj2004@gmail.com</a>.</p>
                    </div>
                    <div className="md:w-1/2 md:ml-8 md:mt-14 mt-8 order-1 md:order-2 flex justify-center">
                        <img src="profile.jpg" className="md:w-[520px] md:h-[650px] rounded-full mt-16" alt="Hello" />
                    </div>
                </div>
            </div>
            <hr />
    
        </>
    );
};


