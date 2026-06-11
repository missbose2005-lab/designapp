import React from "react";

const members = [
  {
    name: "Samanta Edwards",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800",
  },
  {
    name: "Hellen Miller",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800",
  },
  {
    name: "Adriana Granda",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800",
  },
  {
    name: "Selena Macnagdes",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800",
  },
];

const Team: React.FC = () => {
  return (
    <section className="bg-[#f8f6f4] pb-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-light leading-tight">
            MEET THE BEST
            <br />
            TEAM EVER
          </h2>

          <p className="text-[#f26c45] text-5xl italic -mt-4">
            Team
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {members.map((member) => (
            <div
              key={member.name}
              className="text-center"
            >
              <div className="rounded-t-full overflow-hidden h-[320px] bg-[#f3d4c7]">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="mt-5 text-lg">
                {member.name}
              </h3>

              <div className="text-sm text-[#f26c45] mt-2">
                Fb Tv Ln In
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-14">
          <button className="border border-gray-400 px-10 py-3 hover:bg-black hover:text-white transition">
            Explore More
          </button>
        </div>
      </div>
    </section>
  );
};

export default Team;