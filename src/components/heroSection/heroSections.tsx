import React from "react";

const HeroSection:React.FC = ()=>{
    return(
        <>
            <section className="max-w-7xl mx-auto px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 items-center gap-16">
          {/* Left Content */}
          <div>
            <h1 className="text-6xl lg:text-8xl leading-none font-light text-black">
              NAILS WILL
              <br />
              BE PERFECT
            </h1>

            <p className="mt-8 text-gray-500 max-w-md leading-relaxed">
              Lorem Ipsum Dolor Sit Amet, Consectetaur Adipisici
              Elit, Sead Eaiusnod Teampor Incidunt Ut Laborea
              Eat Dolorea Magna Aliqua.
            </p>

            <button className="mt-10 bg-[#d86a3d] text-white px-10 py-4 hover:opacity-90 transition">
              Discover
            </button>
          </div>

          {/* Right Image */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-sm rotate-12 tracking-wider">
                Creative Studio Beauty Avenue
              </div>

              <div className="w-[380px] h-[520px] rounded-t-[220px] overflow-hidden border border-gray-300">
                <img
                  src="https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=1200&auto=format&fit=crop"
                  alt="Nails"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
        </>
    )
}

export default HeroSection;