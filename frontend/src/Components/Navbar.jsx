// src/components/Navbar.js
import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className=" shadow-xl p-4">
      <div className="max-w-7xl mx-auto flex   justify-between items-center ">
        {/* Logo */}
        <div className="text-black text-2xl font-bold" >MyBlog</div>
        <div>
          <button className="lg:hidden " onClick={toggleMenu}>Menu</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
