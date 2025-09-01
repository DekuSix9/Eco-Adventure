import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-green-900 w-full py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4">
        
        {/* Logo */}
        <div className="flex items-center space-x-2">
        
          <h1 className="text-2xl md:text-3xl font-semibold text-white select-none tracking-tight">
            Eco-Adventure
          </h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex space-x-6 items-center text-gray-200 text-lg">
          <NavLink to="/" className="hover:text-white transition">Home</NavLink>
          <NavLink to="/about" className="hover:text-white transition">About</NavLink>
          <NavLink to="/adventures" className="hover:text-white transition">Adventures</NavLink>
          <NavLink to="/blogs" className="hover:text-white transition">Blogs</NavLink>
          <NavLink to="/register" className="hover:text-white transition">Register</NavLink>
          <NavLink to="/login" className="hover:text-white transition">Login</NavLink>
          
        </nav>

        {/* Mobile Menu Toggle */}
        <button className="lg:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden bg-green-900 px-4 pb-4">
          <nav className="flex flex-col space-y-3 text-gray-200 text-lg">
            <NavLink to="/" className="hover:text-white transition" onClick={() => setIsOpen(false)}>Home</NavLink>
            <NavLink to="/about" className="hover:text-white transition" onClick={() => setIsOpen(false)}>About</NavLink>
            <NavLink to="/adventures" className="hover:text-white transition" onClick={() => setIsOpen(false)}>Adventures</NavLink>
            <NavLink to="/blogs" className="hover:text-white transition" onClick={() => setIsOpen(false)}>Blogs</NavLink>
            <NavLink to="/register" className="hover:text-white transition">Register</NavLink>
            <NavLink to="/login" className="hover:text-white transition">Login</NavLink>
           
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
