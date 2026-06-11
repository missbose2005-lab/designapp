import React from "react";

const Footer:React.FC = () => {
  return (
    <footer className="bg-[#f3efec] text-gray-700 px-6 md:px-16 py-12">
      
      {/* Top Section */}
      <div className="grid md:grid-cols-3 gap-10 mb-10">
        
        {/* Left */}
        <div>
          <h3 className="font-serif text-lg mb-4">NEW YORK</h3>
          <p className="text-sm mb-6">
            523 Sylvan Ave, 5th Floor <br />
            Mountain View, CA 94041 USA
          </p>

          <h3 className="font-serif text-lg mb-2">PHONE</h3>
          <p className="text-sm">
            +1 234 719 8948 <br />
            +1 987 654 3210
          </p>
        </div>

        {/* Middle */}
        <div>
          <h3 className="font-serif text-lg mb-4">EMAIL</h3>
          <p className="text-sm mb-6">
            Interested in working with us? <br />
            support@nailart.com
          </p>

          <h3 className="font-serif text-lg mb-2">FOLLOW</h3>
          <p className="text-sm text-orange-400 space-x-2">
            <span className="cursor-pointer">Fb</span>
            <span className="cursor-pointer">Tw</span>
            <span className="cursor-pointer">In</span>
            <span className="cursor-pointer">Lg</span>
          </p>
        </div>

        {/* Right */}
        <div className="flex flex-col justify-between">
          <div>
            <h3 className="font-serif text-lg mb-4">SUBSCRIBE</h3>

            <div className="flex border-b border-gray-400 pb-2">
              <input
                type="email"
                placeholder="Your email"
                className="bg-transparent outline-none flex-1 text-sm"
              />
              <button className="text-sm">→</button>
            </div>
          </div>

          <p className="text-xs mt-6 md:mt-0">
            2026 Beautiva. All Rights Reserved By Artureanec
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-300 pt-6 flex flex-col md:flex-row justify-between items-center">
        
        {/* Logo */}
        <h2 className="font-serif text-lg mb-4 md:mb-0">NAILVA</h2>

        {/* Nav */}
        <div className="flex space-x-6 text-sm">
          <span className="cursor-pointer hover:text-black">Home</span>
          <span className="cursor-pointer hover:text-black">Pages</span>
          <span className="cursor-pointer hover:text-black">Blog</span>
          <span className="cursor-pointer hover:text-black">Shop</span>
          <span className="cursor-pointer hover:text-black">Contacts</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;