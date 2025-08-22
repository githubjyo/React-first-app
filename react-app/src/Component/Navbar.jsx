import React from 'react'
import { NavLink } from 'react-router-dom';
 import './Navbar.css'

const Navbar = () => {
    return (
        <div>
            <nav className="navbar navbar-expand-lg bg-dark">
                <div className="container-fluid">
                    <NavLink className="navbar-brand" to="/"><h2 className='text-warning'> React Router</h2></NavLink>

                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav m-auto   fw-bold">

                            <li className="nav-item mx-3">

                                {/* NavLink-
                                
                                V6 feature
                                SPA

                                Used to navigate from one component to another component without reloading of our web page
                                and It has by default 'active' class 
                                 i.e we get to know in which component currently we are present 
                                
                                */}

                                <NavLink className="nav-link" to="/">Home</NavLink>
                            </li>

                            <li className="nav-item mx-3">
                                {/* <a className="nav-link text-white" href="/about">About</a> */}

                                <NavLink to='/about' className="nav-link">About Us</NavLink>

                            </li>

                            <li className='nav-item mx-3'>
                                <NavLink className="nav-link" to="/contact">Contact Us</NavLink>
                            </li>

                            <li className='nav-item mx-3'>
                                <NavLink className="nav-link" to="/service">Our Services</NavLink>
                            </li>



                        </ul>
                    </div>
                </div>
            </nav>
        </div>
    )
}

export default Navbar
