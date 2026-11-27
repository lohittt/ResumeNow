import React from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {
    const user ={name:"Lohit"}
    const navigate = useNavigate()

    const logoutUser = () => {
        navigate('/')
    }

  return (
    <div className="shadow-bg-white border-b border-gray-300/60">
        <nav className="flex justify-between items-center h-16 max-w-6xl mx-auto px-4">
            <Link to="/">
            <img src="/logo.svg" alt="Logo" />
            </Link>
            <div className="flex items-center gap-4">
                <p className="text-gray-700">Hi, {user?.name}</p>
                <button onClick={logoutUser} className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition-colors">Logout</button>
            </div>
        </nav>
    </div>
  )
}

export default Navbar
