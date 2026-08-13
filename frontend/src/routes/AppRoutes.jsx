import React from "react";
import { Routes, Route } from "react-router-dom";

// Page imports
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Campaigns from "../pages/Campaigns";
import CampaignDetails from "../pages/CampaignDetails";
import Dashboard from "../pages/Dashboard";
import Profile from "../pages/Profile";
import NotFound from "../pages/NotFound";

/**
 * AppRoutes Component
 * Centralized route configuration for the application
 * 
 * Routes:
 * - / - Home page
 * - /login - User login
 * - /register - User registration
 * - /campaigns - List all campaigns
 * - /campaign/:id - Campaign details
 * - /dashboard - User dashboard
 * - /profile - User profile
 * - * - Not found page (wildcard)
 */
const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/campaigns" element={<Campaigns />} />
      <Route path="/campaign/:id" element={<CampaignDetails />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
