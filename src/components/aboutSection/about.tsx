import React from "react";

const About: React.FC = () => {
  return (
    <section className="bg-[#f7f6f4] py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Logos */}
        <div className="grid grid-cols-6 gap-6 mb-24 opacity-40">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="flex items-center justify-center text-xs tracking-[6px] text-gray-500"
            >
              LOGO
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div className="relative flex justify-center">
            {/* Vertical Text */}
            <h2 className="absolute -left-20 top-1/2 -translate-y-1/2 rotate-[-90deg] text-[#f26c45] text-7xl font-light">
              Naliva
            </h2>

            <div className="relative w-[420px] h-[420px]">
              {/* Square */}
              <div className="absolute left-0 top-10 w-56 h-56 bg-[#c8d6cf]" />

              {/* Circle */}
              <div className="absolute bottom-0 right-8 w-44 h-44 rounded-full bg-[#e8c37b]" />

              {/* Illustration Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800"
                  alt="About"
                  className="w-72 h-80 object-cover rounded-lg grayscale"
                />
              </div>
            </div>
          </div>

          {/* Right */}
          <div>
            <div className="relative">
              <h2 className="text-5xl lg:text-6xl font-light leading-tight text-black">
                AWESOME WARM WORDS
                <br />
                ABOUT NALIVA STUDIO
              </h2>

              <span className="absolute -right-6 top-4 text-[#f26c45] text-6xl italic">
                About
              </span>
            </div>

            <p className="mt-10 text-gray-500 leading-8">
              Sillago Bobtail Snipe Eel Swallower Mola Mola Sunfish Rough
              Pomfret Cookie-Cutter Shark Daggertooth Pike Conger.
            </p>

            <p className="mt-6 text-gray-500 leading-8">
              Gulf Menhaden Ghost Flathead Kafue Pike Lake Trout. Betta
              Gunnel Bighead Carp Sarcastic Fringehead Slimehead Pike Eel
              New Zealand Sand Diver Squirrelfish.
            </p>

            <button className="mt-10 border border-gray-400 px-10 py-4 text-sm hover:bg-black hover:text-white transition">
              Explore More
            </button>

            {/* Stats */}
            <div className="flex gap-20 mt-20">
              <div>
                <p className="text-sm text-gray-500">
                  Years Of Experience
                </p>

                <h3 className="text-7xl font-light">
                  10<span className="ml-2">+</span>
                </h3>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Happy Clients
                </p>

                <h3 className="text-7xl font-light">
                  2k
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;