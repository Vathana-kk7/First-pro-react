import React from 'react'

function Cardreduceble({ logo, company, location, title, type, description, salary }) {
  return (
    <div className="w-full md:w-[45%] lg:w-[24%] rounded-lg p-5 shadow-lg my-5 bg-white mt-3 mx-auto">
      {/* Logo and Company Info */}
      <div className="flex mt-5 items-center">
        <img src={logo} alt={company} className="w-[45px] h-[45px] object-contain" />
        <div className="ms-3">
          <h1 className="font-medium text-xl">{company}</h1>
          <p className="text-gray-500">{location}</p>
        </div>
      </div>

      {/* Job Info */}
      <div className="mt-5">
        <h2 className="text-2xl font-semibold text-gray-800">{title}</h2>
        <p className="text-sm text-gray-500">{type}</p>
        <p className="text-gray-600 pt-3 border-t border-gray-200 leading-relaxed">
          {description}
        </p>
      </div>

      {/* Salary and Button */}
      <div className="mt-5 flex justify-between items-center">
        <span className="font-semibold text-lg text-gray-700">{salary}</span>
        <button className="py-2 px-8 border border-blue-800 text-blue-800 rounded-3xl hover:bg-blue-800 hover:text-white transition duration-200">
          Apply Now
        </button>
      </div>
    </div>
  )
}

export default Cardreduceble
