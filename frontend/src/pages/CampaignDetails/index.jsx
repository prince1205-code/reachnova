import React from "react";
import { useParams } from "react-router-dom";

const CampaignDetails = () => {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <button className="text-blue-600 hover:underline font-semibold mb-4">
            ← Back to Campaigns
          </button>
          <h1 className="text-4xl font-bold text-gray-900">
            Campaign Details Page
          </h1>
          <p className="text-gray-600 mt-2">Campaign ID: {id}</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="grid grid-cols-2 gap-8 mb-8">
            <div>
              <h2 className="text-sm font-semibold text-gray-500 uppercase mb-2">
                Campaign Name
              </h2>
              <p className="text-2xl font-bold text-gray-900">
                Summer Sale 2024
              </p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-gray-500 uppercase mb-2">
                Status
              </h2>
              <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full font-semibold">
                Active
              </span>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-gray-500 uppercase mb-2">
                Total Reach
              </h2>
              <p className="text-2xl font-bold text-gray-900">1,250</p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-gray-500 uppercase mb-2">
                Engagement Rate
              </h2>
              <p className="text-2xl font-bold text-gray-900">8.5%</p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Description
            </h3>
            <p className="text-gray-600 leading-relaxed">
              This campaign is designed to drive sales during the summer season
              with targeted outreach to relevant audience segments.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignDetails;
