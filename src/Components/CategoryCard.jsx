import React from 'react'
import { FaQuestion } from "react-icons/fa";
import * as FaIcons from "react-icons/fa6"
export const CategoryCard = ({category}) => {
    

    const ReactIcon =FaIcons[category.icon] || FaQuestion
  return (
    <div className="bg-slate-800 p-5 rounded-xl h-full flex flex-col ">
      <ReactIcon size={35} className="text-white mb-3"/>
      <p className='text-yellow-400 font-bold text-lg mb-2'>{category.name}</p>
      <p className='text-white font-bold mb-2'>{category.description}</p>
    </div>
  )
}


