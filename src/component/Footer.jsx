import React from 'react'

function Footer() {
  return (
    <div>
       <div className="relative bg-gray-100 mt-32 h-[300px] flex justify-center items-end">
            {/* <h1>dfsdf</h1> */}
            <div className=' absolute -top-20 w-[90%] sm:w-[80%] md:w-[70%] bg-white shadow-[0_6px_100px_rgba(0,0,0,0.2)] rounded-4xl p-6 text-center'>
                <div className='sm:text-2xl my-3 '>
                <h1 className='font-medium text-2xl sm:text-3xl'>Never Want to Miss Any <span className='text-blue-800'>Job News?</span></h1> 
                    <form method='post'className='mt-5 flex flex-col sm:flex-row justify-center items-center gap-2'>
                    <input type="text" className='mt-5 outline-0 bg-gray-200 rounded-4xl p-1 w-full'  placeholder='Enter your adress'/>
                    <button className='bg-blue-800 text-white px-4 py-2 mt-5 rounded-4xl '>Subscribe</button>
                </form>
                </div>
                
            </div>
           <div className="flex justify-center items-center bg-blue-600 w-full h-[250px] -my-50 sm:flexed">
            <nav>
              <ul className="flex gap-16 text-white sm:flex-col-3 lg-col-4">
                {/* Column 1 */}
                <li className="flex flex-col gap-1  text-xl">
                  <a href="" className="font-bold">C<span className='text-yellow-500'>h</span>akr<span className='text-yellow-500'>i</span></a>
                </li>

                {/* Column 2 */}
                <li className="flex flex-col gap-2">
                  <a href="" className="font-bold">About</a>
                  <ul className="flex flex-col gap-1">
                    <li><a href="">Process</a></li>
                    <li><a href="">Partners Relations</a></li>
                    <li><a href="">Blog</a></li>
                  </ul  >
                  <a href="" className="font-bold">Coreers</a>
                  <ul className="flex flex-col gap-1">
                    <li><a href="">Process</a></li>
                    <li><a href="">Partners Relations</a></li>
                    <li><a href="">Blog</a></li>
                  </ul>
                </li>

                {/* Column 3 */}
                <li className="flex flex-col gap-2">
                  <a href="" className="font-bold">Job</a>
                  <ul className="flex flex-col gap-1">
                    <li><a href="">Job Feature</a></li>
                    <li><a href="">Contact Us</a></li>
                    <li><a href="">Help</a></li>
                  </ul>
                  <a href="" className="font-bold">Job</a>
                  <ul className="flex flex-col gap-1">
                    <li><a href="">Private Povity</a></li>
                  </ul>
                </li>
              </ul>
            </nav>
          </div>
        </div> 
    </div>
  )
}

export default Footer
  