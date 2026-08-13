import React from "react";

const Profile = () => {
  const userInfo = {
    name: "John Doe",
    email: "john@example.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    joinDate: "January 15, 2024",
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Profile Page</h1>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex items-center mb-8">
            <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center text-white text-3xl">
              JD
            </div>
            <div className="ml-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {userInfo.name}
              </h2>
              <p className="text-gray-600">{userInfo.email}</p>
            </div>
          </div>

          <div className="space-y-4 border-t pt-6">
            <div className="flex justify-between">
              <span className="text-gray-600 font-medium">Email</span>
              <span className="text-gray-900">{userInfo.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 font-medium">Phone</span>
              <span className="text-gray-900">{userInfo.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 font-medium">Location</span>
              <span className="text-gray-900">{userInfo.location}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 font-medium">Member Since</span>
              <span className="text-gray-900">{userInfo.joinDate}</span>
            </div>
          </div>

          <button className="w-full mt-8 px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">
            Edit Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
