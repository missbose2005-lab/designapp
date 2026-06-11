import React from "react";

const pricing = [
  {
    service: "Classic / European Manicure + Gel Polish",
    price: "$25.00",
  },
  {
    service: "Classic / European Manicure + Gel Polish",
    price: "$25.00",
  },
  {
    service: "Classic / European Manicure + Gel Polish",
    price: "$25.00",
  },
  {
    service: "Classic / European Manicure + Gel Polish",
    price: "$25.00",
  },
  {
    service: "Classic / European Manicure + Gel Polish",
    price: "$25.00",
  },
  {
    service: "Classic / European Manicure + Gel Polish",
    price: "$25.00",
  },
];

const Pricing: React.FC = () => {
  return (
    <section className="bg-[#f7f6f4] py-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-light leading-tight">
            THE BEST PRICING
            <br />
            PLANS OF OUR SERVICES
          </h2>

          <p className="text-[#f26c45] text-6xl italic -mt-2">
            Prices
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
          {pricing.map((item, index) => (
            <div
              key={index}
              className="border-b border-gray-300 pb-5"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-sm md:text-base">
                    {item.service}
                  </h3>

                  <p className="text-xs text-gray-500 mt-2">
                    Withdrawal is included in the price
                  </p>
                </div>

                <span className="bg-black text-white text-xs px-3 py-2">
                  {item.price}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-14">
          <button className="border border-gray-400 px-10 py-4 hover:bg-black hover:text-white transition">
            Explore More
          </button>
        </div>
      </div>
    </section>
  );
};

export default Pricing;