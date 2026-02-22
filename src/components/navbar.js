import React from "react";
import { Link }from "react-router-dom";
import"../styles/navbar.css";
import Image2 from"../images/image0.png";

function Navbar(){

    return(

        <nav className="navbar">

            <h1>PERFECT</h1>

            <p>Fitness and Training</p>

            <ul className="links">

                <li><Link to ="/">Home</Link></li>

                <li><Link to ="/about">About Us</Link></li>

                <li><Link to ="/packages">Packages</Link></li>

                <li><Link to ="/training">Training</Link></li>
                
                <li><Link to ="/contact">Contact Us</Link></li>
              
            </ul>

                   <img src={Image2} alt="TR" className="image3"></img>

        </nav>

    )
}
export default Navbar;