import React from "react";

const blogs = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e",
    title: "Beauty evening makeup from Beautium",
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f",
    title: "Beauty evening makeup from Beautium",
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1512499617640-c2f999098c01",
    title: "Beauty evening makeup from Beautium",
  },
];

const BlogSection:React.FC = () => {
  return (
    <div className="bg-[#f7f4f2] px-6 md:px-16 py-12">
      
      {/* Heading */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-10">
        <h1 className="text-2xl md:text-4xl font-serif text-center md:text-left leading-snug">
          INTERESTING AND USEFUL <br />
          ARTICLES FROM OUR{" "}
          <span className="text-orange-400 italic text-3xl">Blog</span>
        </h1>

        <button className="border px-6 py-2 text-sm mt-4 md:mt-0 hover:bg-black hover:text-white transition">
          Explore More
        </button>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-8">
        {blogs.map((blog) => (
          <div key={blog.id}>
            
            {/* Image */}
            <div className="relative">
              <img
                src={blog.img}
                alt=""
                className="w-full h-64 object-cover"
              />

              {/* Date */}
              <div className="absolute bottom-3 left-3 bg-white px-3 py-2 text-center shadow">
                <p className="text-lg font-semibold">16</p>
                <p className="text-xs text-gray-500">Oct 22</p>
              </div>
            </div>

            {/* Content */}
            <div className="mt-4">
              <p className="text-xs text-orange-400 mb-2">Makeup</p>
              <h3 className="text-sm text-gray-800 font-medium">
                {blog.title}
              </h3>
            </div>

            {/* Divider */}
            <div className="border-b mt-4"></div>
          </div>
        ))}
      </div>

      {/* Brands / Logos */}
      <div className="flex justify-between items-center opacity-40 mt-12 flex-wrap gap-6">
        <span className="text-sm">NATURE</span>
        <span className="text-sm">NATURE</span>
        <span className="text-sm">NATURE</span>
        <span className="text-sm">NATURE</span>
        <span className="text-sm">NATURE</span>
      </div>

      {/* Instagram Section */}
      <div className="flex justify-between items-center mt-12">
        <h2 className="text-3xl italic text-orange-400 font-serif">
          Instagram
        </h2>

        <h2 className="text-xl font-serif">#NAILVA</h2>
      </div>
    </div>
  );
};

export default BlogSection;