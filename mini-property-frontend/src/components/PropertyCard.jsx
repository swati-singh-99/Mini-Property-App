import React, { useState } from "react";
import { showInterest } from "../api/property";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

export default function PropertyCard({ property, currentUser }) {
  const [loading, setLoading] = useState(false);
  const naviagte = useNavigate();
  const [interested, setInterested] = useState(
    property.interestedUsers?.includes(currentUser?.id)
  );

  console.log("my image",property.image)

  const handleInterest = async () => {
    try {
      setLoading(true);
      await showInterest(property._id);
      setInterested(true);
    } catch (err) {
      naviagte("/login");
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="group bg-slate-900/90 border border-slate-700/40 rounded-xl overflow-hidden 
                    shadow-lg hover:shadow-xl transition hover:-translate-y-1">

      <div className="relative h-44 overflow-hidden">
        <img
        src={`${import.meta.env.VITE_API_URL}${property.image}`}
        alt={property.title}
        className="h-full w-full object-cover group-hover:scale-105 transition"
      />

     <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
     </div>

      <div className="p-5">
        <h3 className="text-lg font-semibold text-slate-100 truncate">
          {property.title}
        </h3>

        {/* Description */}
        <p className="text-slate-300 text-sm mt-1 line-clamp-2">
          {property.description || "No description provided."}
        </p>

        {/* Meta */}
        <div className="mt-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400">Location</p>
            <p className="text-sm text-slate-200">
              {property.location}
            </p>
          </div>

          <div className="text-right">
            <p className="text-xs text-slate-400">Price</p>
            <p className="text-base font-semibold text-emerald-400">
              ₹ {property.price.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-5 flex items-center justify-between">
          <p className="text-xs text-slate-400">
            {property.interestedUsers.length} interested
          </p>

          <button
            onClick={handleInterest}
            disabled={interested || loading}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition
              ${
                interested
                  ? "bg-slate-700 text-slate-300 cursor-not-allowed"
                  : "bg-emerald-500 text-black hover:bg-emerald-400"
              }`}
          >
            {interested
              ? "Interested"
              : loading
              ? "Please wait..."
              : "Show interest"}
          </button>
        </div>
      </div>
    </div>
  );
}
