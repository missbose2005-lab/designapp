import React from "react";
import { ShoppingBag, Search, Menu } from "lucide-react";
import { Link } from "react-router-dom";


const Header:React.FC=()=>{
    return(
        <>
            <header className="border-b border-gray-300">
                    <div className="max-w-7xl mx-auto flex items-center justify-between h-16">
                      <div className="w-16 h-16 border-r border-gray-300 flex items-center justify-center">
                        <Menu size={18} />
                      </div>
            
                      <div className="flex items-center gap-12">
                        <h1 className="text-xl tracking-widest font-light">
                          NAILVA
                        </h1>
            
                        <nav className="hidden md:flex items-center gap-10 text-sm text-gray-700">
                          <Link to="/" className="text-orange-500">
                            Home
                          </Link>
                          <Link to="#">Services</Link>
                          <Link to="/blog">Blog</Link>
                          <Link to="#">Shop</Link>
                          <Link to="#">Contacts</Link>
                        </nav>
                      </div>
            
                      <div className="hidden lg:block text-xl font-light">
                        +1 800 671 49 32
                      </div>
            
                      <div className="flex items-center">
                        <div className="flex items-center gap-6 px-8 border-l border-r border-gray-300 h-16">
                          <ShoppingBag size={18} />
                          <Search size={18} />
                        </div>
            
                        <button className="px-10 text-sm font-medium">
                          Get In Touch
                        </button>
                      </div>
                    </div>
                  </header>
        </>
    )
};

export default Header;