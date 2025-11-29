import React from 'react'
import { IoHomeOutline } from "react-icons/io5";
import { MdOutlineFindInPage } from "react-icons/md";
import { MdWorkOutline } from "react-icons/md";
import { TiContacts } from "react-icons/ti";

function ButtonBar() {
  return (
    <div className='sm:hidden fixed w-full bottom-0 py-4 border-t border-gray-300'>
        <ul className='flex justify-around'>
            <a href="" className='text-sm'>
                <li>
                    <IoHomeOutline className='m-auto text-xl'/>
                    <p>Home</p>
                </li>
            </a>
            <a href="" className='text-sm'>
                <li>
                    <MdOutlineFindInPage className='m-auto text-xl'/>
                    <p>Solition</p>
                </li>
            </a>
            <a href="" className='text-sm'>
                <li>
                    <MdWorkOutline  className='m-auto text-xl'/>
                    <p>Job</p>
                </li>
            </a>
            <a href="" className='text-sm'>
                <li>
                    <TiContacts  className='m-auto text-xl'/>
                    <p>Contact</p>
                </li>
            </a>
        </ul>
    </div>
  )
}

export default ButtonBar
