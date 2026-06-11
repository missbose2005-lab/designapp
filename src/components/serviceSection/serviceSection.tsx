import React from "react";

const services = [
  {
    title: "Non-Injection Mesotherapy",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800",
  },
  {
    title: "Gel Overlay Treatment",
    image:
      "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=800",
  },
  {
    title: "Crystal Gloss Finish",
    image:
      "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=800",
  },
  {
    title: "Premium Gel Polish Service",
    image:
      "https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=800",
  },
];

const Services: React.FC = () => {
  return (
    <section className="bg-[#ad6d53] min-h-screen py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-white text-4xl md:text-6xl font-light leading-tight">
            SERVICES FOR
            <br />
            THE BEST CLIENTS
          </h2>

          <p className="text-[#ff7f50] text-3xl italic mt-2">
            Awesome services
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div key={service.title} className="text-center">
              <div className="overflow-hidden rounded-t-full border border-white/50 h-[340px]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover hover:scale-105 transition duration-500"
                />
              </div>

              <h3 className="text-white mt-5 text-sm">
                {service.title}
              </h3>
            </div>
          ))}
        </div>

        {/* Button */}
        <div className="flex justify-center mt-20">
          <button className="border border-white text-white px-10 py-4 hover:bg-white hover:text-[#ad6d53] transition">
            Explore More
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;