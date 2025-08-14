import React, { useState } from "react";

const PricingToggle = () => {
  const [billingCycle, setBillingCycle] = useState("monthly"); // or "yearly"

  const pricingPlans = {
    monthly: [
      { name: "Basic", price: 799, features: ["Schedule posts", "1 social profile"] },
      { name: "Pro", price: 1599, features: ["All Basic", "5 social profiles", "Analytics"] },
      { name: "Enterprise", price: 3999, features: ["All Pro", "Unlimited profiles", "Team collaboration"] },
    ],
    yearly: [
      { name: "Basic", price: 7999, features: ["Schedule posts", "1 social profile"] },
      { name: "Pro", price: 15999, features: ["All Basic", "5 social profiles", "Analytics"] },
      { name: "Enterprise", price: 39999, features: ["All Pro", "Unlimited profiles", "Team collaboration"] },
    ],
  };

  return (
    <div className="max-w-4xl mx-auto pb-20 mb-20 bg-white rounded-md shadow-md mt-10 text-center">
      <h2 className="text-3xl font-bold mb-6">Pricing Plans</h2>

      <div className="inline-flex mb-8 border rounded-full bg-white">
        <button
          className={`px-6 py-2 rounded-full font-semibold transition ${
            billingCycle === "monthly"
              ? "bg-yellow-500 text-black"
              : "text-gray-600 hover:text-black"
          }`}
          onClick={() => setBillingCycle("monthly")}
        >
          Monthly
        </button>
        <button
          className={`px-6 py-2 rounded-full font-semibold transition ${
            billingCycle === "yearly"
              ? "bg-yellow-500 text-black"
              : "text-gray-600 hover:text-black"
          }`}
          onClick={() => setBillingCycle("yearly")}
        >
          Yearly (Save 20%)
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {pricingPlans[billingCycle].map(({ name, price, features }) => (
          <div
            key={name}
            className="bg-yellow-50 p-6 rounded-md shadow hover:shadow-lg transition"
          >
            <h3 className="text-xl font-bold mb-4">{name}</h3>
            <p className="text-3xl font-extrabold mb-4">₹{price}</p>
            <ul className="mb-6 text-left list-disc list-inside text-gray-700">
              {features.map((feat, idx) => (
                <li key={idx}>{feat}</li>
              ))}
            </ul>
            <button className="bg-yellow-500 text-black px-5 py-2 rounded hover:bg-yellow-600 font-semibold w-full">
              Choose Plan
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PricingToggle;
