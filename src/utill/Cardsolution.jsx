import React from 'react'

function Cardsolution({ title, date, icon: Icon, iconColor }) {
  return (
    <div className='bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200'>
      <div className='flex items-center p-4'>
        <Icon className={`text-3xl me-2 ${iconColor}`} />
        <div>
          <p className='font-bold'>{title}</p>
          <p>{date}</p>
        </div>
      </div>
    </div>
  )
}

export default Cardsolution
