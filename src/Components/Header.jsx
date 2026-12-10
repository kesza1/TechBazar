
import React from 'react'
import { NavLink, useNavigate } from 'react-router'
import { GrTechnology } from "react-icons/gr"
import { useContext } from 'react'
import { UserContext } from '../../context/UserContext'
import { CiLogin, CiLogout } from "react-icons/ci";
import { FaRegUserCircle } from "react-icons/fa";

export const Header = () => {
const { user , logoutUser, isLoggedin } = useContext(UserContext)
const navigate = useNavigate()


const handleLogout = async()=>{
  await logoutUser()
  navigate('/')
}
  return (
    <header className="bg-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-6 h-15 flex items-center justify-between ">

        <NavLink to="/" className="text-white text-sm">
          <GrTechnology />
        </NavLink>

        <nav className="flex items-center gap-3 text-xs uppercase">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "text-yellow-300" : "text-white hover:text-yellow-300"
            }
          >
            Kezdőlap
          </NavLink>
{isLoggedin ?
    <>
        <div className='w-10 rounded-full'><FaRegUserCircle />
           <span className='text-[8px]'>{user.displayName}</span>
        </div>
        <button onClick={logoutUser}>
            <CiLogout />
        </button>
    </>
    :
    <NavLink to="/login">
        <CiLogin />
    </NavLink>
}
          <NavLink
            to="/products"
            className={({ isActive }) =>
              isActive ? "text-yellow-300" : "text-white hover:text-yellow-300"
            }
          >
            Termékek
          </NavLink>
           
         {isLoggedin && 
  <NavLink
    to="/add-product"
    className={({ isActive }) =>
      isActive ? "text-yellow-300" : "text-white hover:text-yellow-300"
    }
  >
    Termék hozzáadása
  </NavLink>
}
<NavLink to="/profile" className='w-10 rounded-full'>
    {user.photoURL
        ? <img src={user.photoURL} alt="avatar" className='w-8 h-8 rounded-full object-cover' />
        : <FaRegUserCircle />
    }
    <span className='text-[8px]'>{user.displayName}</span>
</NavLink>
          
        </nav>

      </div>
    </header>
  )
}
