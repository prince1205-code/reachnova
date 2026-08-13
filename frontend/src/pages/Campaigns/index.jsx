import React, { useState } from "react";

const Campaigns = () => {
  const [campaigns] = useState([
    {
      id: 1,
      name: "Summer Sale 2024",
      status: "active",
      reach: 1250,
      engagement: "8.5%",
    },
    {
      id: 2,
      name: "New Year Campaign",
      status: "active",
      reach: 2100,
      engagement: "12.3%",
    },
    {
      id: 3,
      name: "Holiday Special",
      status: "completed",
      reach: 3400,
      engagement: "15.1%",
    },
  ]);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Campaigns Page</h1>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">
            Create Campaign
          </button>
        </div>

        <div className="grid gap-6">
          {campaigns.map((campaign) => (
            <div
              key={campaign.id}
              className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition cursor-pointer"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">
                    {campaign.name}
                  </h2>
                  <div className="flex gap-4 text-sm text-gray-600">
                    <span>Reach: {campaign.reach}</span>
                    <span>Engagement: {campaign.engagement}</span>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    campaign.status === "active"
                      ? "bg-green-100 text-green-800"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {campaign.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Campaigns;
