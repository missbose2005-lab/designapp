import React from "react";

const Testimonials: React.FC = () => {
  return (
    <section className="bg-[#f7f6f4] py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Illustration */}
          <div className="flex justify-center">
            <div className="relative w-[400px] h-[400px]">
              {/* Background Square */}
              <div className="absolute top-8 left-8 w-48 h-48 bg-[#d8e5df]" />

              {/* Background Circle */}
              <div className="absolute bottom-10 left-28 w-36 h-36 rounded-full bg-[#e7c17a]" />

              {/* Illustration Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800"
                  alt="Testimonial"
                  className="w-64 h-80 object-cover rounded-lg grayscale opacity-80"
                />
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div>
            <div className="relative">
              <h2 className="text-5xl md:text-6xl font-light leading-tight">
                WHAT PEOPLE SAY
                <br />
                ABOUT NAILVA
              </h2>

              <span className="absolute right-0 top-8 text-[#f26c45] text-5xl italic">
                Testimonials
              </span>
            </div>

            <p className="mt-10 text-gray-500 leading-7 max-w-lg">
              Gulf menhaden ghost flathead Kafue pike lake trout.
              Stingray gibberfish. Gulf menhaden ghost flathead
              Kafue pike lake trout. Betta gunnel bighead carp
              sarcastic fringehead slimehead pike eel New Zealand
              sand diver squirrelfish elasmobranch banjo catfish,
              pomfret.
            </p>

            <h4 className="mt-8 text-lg font-medium">
              Samanta Powers
            </h4>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;