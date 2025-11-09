import React from "react";

export const Education: React.FC = () => {
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-20">
        <div>
          <div className="flex">
            <img className="w-40" src="education.png" alt="education" />
            <h1 className="text-3xl md:text-5xl mt-16 ml-4 font-bold text-teal-700 text-center">
              EDUCATION
            </h1>
          </div>
        </div>
        <div className="w-full grid py-8">
          <h1 className="font-bold text-3xl mt-8">College (Current)</h1>
          <div className="shadow-md shadow-gray-200 mt-3">
            <h1 className="font-extrabold ml-2 text-red-800">2021-2025</h1>
            <h1 className="ml-2 text-teal-700 font-bold text-2xl">
              THE TECHNOLOGICAL INSTITUTE OF TEXTILE AND SCIENCES(BHIWANI)
            </h1>
            <p className="ml-2 text-teal-800">
              (Affiliated from Maharshi Dayanand University-Rohtak)
            </p>
            <p className="ml-2 font-bold">
              Courses-{" "}
              <span className="font-thin">Computer Science Engineering</span>
            </p>
            <p className="ml-2">
              Maintaining above 80% average in computer science studies. Top
              performer at the Technological Institute of Textile and Sciences,
              Bhiwani.
            </p>
          </div>
          <h1 className="font-bold text-3xl mt-8">Senior Secondary Examination</h1>
          <div className="shadow-md shadow-gray-200 mt-3">
            <h1 className="font-extrabold ml-2 text-red-800">2020-2021</h1>
            <h1 className="ml-2 text-teal-700 font-bold text-2xl">
              Pt. Sita Ram Shastri Girls Sr. Sec. School(Bhiwani)
            </h1>
            <p className="ml-2 font-bold">
              Courses- <span className="font-thin">Science Stream (Non-Medical)</span>
            </p>
            <p className="ml-2">
              Achieved 97% in Board Examinations. Ranked among the top three
              students in the class.
            </p>
          </div>
          <h1 className="font-bold text-3xl mt-8">Matriculation Examination</h1>
          <div className="shadow-md shadow-gray-200 mt-3">
            <h1 className="font-extrabold ml-2 text-red-800">2018-2019</h1>
            <h1 className="ml-2 text-teal-700 font-bold text-2xl">
              Pt. Sita Ram Shastri Girls Sr. Sec. School(Bhiwani)
            </h1>
            <p className="ml-2 font-bold">
              Courses- <span className="font-thin">General Subjects</span>
            </p>
            <p className="ml-2">
              Achieved 91.6% in Board Examinations. Ranked among the top three
              students in the class.
            </p>
          </div>
        </div>
        <div className="flex">
          <img className="w-40" src="certificate.png" alt="certificate" />
          <h1 className="text-3xl md:text-5xl mt-16 ml-4 font-bold text-teal-700 text-center">
            CERTIFICATE
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <img className="w-96 h-96" src="certificate1.jpeg" alt="" />
          <img className="w-96 h-96" src="certificate2.jpeg" alt="" />
        </div>
      </div>
    </>
  );
};
