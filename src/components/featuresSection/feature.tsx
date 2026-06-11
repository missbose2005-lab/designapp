import React from "react";
import { Sparkles, Scissors, Brush, Monitor } from "lucide-react";

const features = [
  {
    title: "Professional manicure",
    desc: "Gulf menhaden ghost flathead kafue pike lake trout.",
    icon: Sparkles,
  },
  {
    title: "Treatment of nails",
    desc: "Gulf menhaden ghost flathead kafue pike lake trout.",
    icon: Scissors,
  },
  {
    title: "Best and modern tools",
    desc: "Gulf menhaden ghost flathead kafue pike lake trout.",
    icon: Brush,
  },
  {
    title: "Electronic devices",
    desc: "Gulf menhaden ghost flathead kafue pike lake trout.",
    icon: Monitor,
  },
];

const Features: React.FC = () => {
  return (
    <section className="bg-[#f8f6f4] py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-light leading-tight">
            PROFESSIONAL WORK
            <br />
            IN OUR STUDIO
          </h2>

          <p className="text-[#f26c45] text-5xl italic -mt-4">
            Features
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div key={feature.title} className="text-center">
                <Icon
                  size={42}
                  className="mx-auto text-[#f26c45]"
                />

                <h3 className="mt-6 text-lg">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm text-gray-500 leading-6">
                  {feature.desc}
                </p>
              </div>
            );
          })}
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

export default Features;