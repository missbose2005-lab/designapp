import React from "react";

const blogs = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1604654894610-df63bc536371",
    title: "Trending nail art designs and nail art ideas",
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273",
    title: "The best way to cleanse your skin at home",
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",
    title: "10+ hairstyle hacks to hide thinning hair",
  },
  {
    id: 4,
    img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e",
    title: "Beauty evening makeup from Beautium",
  },
  {
    id: 5,
    img: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f",
    title: "Hair coloring without external harm and focal loss",
  },
  {
    id: 6,
    img: "https://images.unsplash.com/photo-1512499617640-c2f999098c01",
    title: "Why nails weaken after gel polish removal",
  },
];

const BlogPage:React.FC = () => {
  return (
    <div className="bg-[#f7f4f2] py-10 px-6 md:px-16">
      
      {/* Header */}
      <div className="text-center mb-10">
        <h2 className="text-sm text-gray-500">Home / Blog</h2>
        <h1 className="text-3xl md:text-4xl font-serif mt-2">
          INTERESTING AND USEFUL ARTICLES FROM OUR{" "}
          <span className="text-orange-400 italic">Blog</span>
        </h1>
      </div>

      {/* Blog Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        {blogs.map((blog) => (
          <div key={blog.id} className="bg-white shadow-sm">
            
            {/* Image */}
            <div className="relative">
              <img
                src={blog.img}
                alt=""
                className="w-full h-60 object-cover"
              />

              {/* Date Box */}
              <div className="absolute bottom-3 left-3 bg-white px-3 py-2 text-center shadow">
                <p className="text-lg font-semibold">16</p>
                <p className="text-xs text-gray-500">Oct 22</p>
              </div>
            </div>

            {/* Content */}
            <div className="p-4">
              <p className="text-xs text-orange-400 mb-1">Makeup</p>
              <h3 className="text-sm font-medium text-gray-800">
                {blog.title}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {/* Button */}
      <div className="flex justify-end mt-8">
        <button className="border px-5 py-2 text-sm hover:bg-black hover:text-white transition">
          Explore More
        </button>
      </div>
    </div>
  );
};

export default BlogPage;