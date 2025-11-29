import React from 'react'
import { FaRegFileCode } from 'react-icons/fa'   // ✅ You forgot this import
import Cardsolution from '../utill/Cardsolution'

function Section() {
  const arr = [
    { title: 'Programming', date: '19, Oct 2025', icon: FaRegFileCode, iconColor: 'text-red-400' },
    { title: 'Programming', date: '19, Oct 2025', icon: FaRegFileCode, iconColor: 'text-red-400' },
    { title: 'Programming', date: '19, Oct 2025', icon: FaRegFileCode, iconColor: 'text-red-400' },
    { title: 'Programming', date: '19, Oct 2025', icon: FaRegFileCode, iconColor: 'text-red-400' },
  ]

  return (
    <div className='w-full py-5 bg-gray-100 p-3'>
      <h1 className='text-center text-3xl font-medium'>Our Platform</h1>
      <h1 className='text-center text-3xl font-medium'>
        Many <span className='text-blue-800'>Solution</span>
      </h1>

      <div className='mt-5 flex justify-between flex-wrap gap-3'>
        {arr.map((v, i) => (
          <Cardsolution key={i} title={v.title} date={v.date} icon={v.icon} iconColor={v.iconColor}
          />
        ))}
      </div>
    </div>
  )
}

export default Section
