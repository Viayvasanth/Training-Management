import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import '../styles/sidebar.css';
import { GiHamburgerMenu } from "react-icons/gi";
import { IoCloseSharp } from "react-icons/io5";


const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <>
      <button className="hamburger-btn" onClick={toggleSidebar}>
        {isOpen ? <IoCloseSharp /> : <GiHamburgerMenu />}
      </button> 

      <div className={`sidebar-container ${isOpen ? 'active-nav' : ''}`}> 
        <nav className="nav-menu">
          <NavLink to="/" >Dashboard</NavLink>
          <NavLink to="/Subjects">Subjects</NavLink>
          <NavLink to="/Courses">Courses</NavLink>
          <NavLink to="/Batches">Batches</NavLink>
          <NavLink to="/Students">Students</NavLink>
        </nav>
      </div>
      
    </>
  );
};

export default Sidebar;
