import React from "react";

const gallery = [
  {
    title: "Manicure & Nail Coloring Lac",
    image:
      "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=800",
  },
  {
    title: "A+ Manicure",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800",
  },
  {
    title: "Gel Nail Polish",
    image:
      "https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=800",
  },
  {
    title: "Partial Manicure & Gel Nail Polish",
    image:
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800",
  },
];

const Gallery: React.FC = () => {
  return (
    <section className="bg-[#ad6d53] py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-14">
          <div className="flex flex-wrap items-center gap-4">
            <h2 className="text-white text-5xl font-light">
              WE MADE AWESOME
              <br />
              WORK FOR OUR CLIENTS
            </h2>

            <span className="text-[#f4a37f] text-6xl italic">
              Gallery Of Works
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {gallery.map((item) => (
            <div
              key={item.title}
              className="relative overflow-hidden group"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-[420px] w-full object-cover group-hover:scale-105 transition duration-500"
              />

              <div className="absolute bottom-4 left-4 text-white text-sm">
                {item.title}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;