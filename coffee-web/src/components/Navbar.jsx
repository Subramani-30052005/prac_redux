import React from 'react'
import { FaCoffee } from "react-icons/fa";
import {Link} from 'react-scroll'


const Navbar = () => {
  return (
    <div className='bg-red-100'>
        <div>
            <div>
                <div>
                    <span>
                        <FaCoffee/>
                    </span>
                    <h1>CafePulse</h1>
                </div>
                <nav>
                    <Link to="home" spy={true} duration={500} className="cursor-pointer">Home</Link>
                    <Link to="menu" spy={true} duration={500} className="cursor-pointer">Menu</Link>
                    <Link to="about" spy={true} duration={500} className="cursor-pointer">About Us</Link>
                    <Link to="products" spy={true} duration={500} className="cursor-pointer">Products</Link>
                    <Link to="reviews" spy={true} duration={500} className="cursor-pointer">Reviews</Link>
                </nav>
                <div>
                    <button>Login</button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Navbar
