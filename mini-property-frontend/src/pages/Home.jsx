import React, { useEffect, useState, useContext } from "react";
import { getAllProperties } from "../api/property";
import PropertyCard from "../components/PropertyCard";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const { user, logoutUser } = useContext(AuthContext);
  const navigate = useNavigate();

  // ✅ Check login status once on mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token); // sets true or false once
  }, []);

  // ✅ Fetch properties once on mount
  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const res = await getAllProperties();
        setProperties(res.data?.data || []);
      } catch (err) {
        setError("Failed to load properties");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#020617] to-[#0f172a] px-4 sm:px-6 lg:px-10 py-6">
      {/* Navbar */}
      <div className="max-w-7xl mx-auto flex justify-between items-center mb-10">
        <h1
          className="text-3xl sm:text-4xl font-bold text-white cursor-pointer"
          onClick={() => navigate("/")}
        >
          PropertyHub
        </h1>

        <div className="space-x-4">
          {!isLoggedIn ? (
            <>
              <button
                onClick={() => navigate("/login")}
                className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
              >
                Login
              </button>
              <button
                onClick={() => navigate("/register")}
                className="px-4 py-2 rounded-lg bg-slate-800 text-white hover:bg-slate-700 transition"
              >
                Register
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => navigate("/addProperty")}
                className="px-4 py-2 rounded-lg bg-emerald-500 text-black hover:bg-emerald-400 transition"
              >
                Add Property
              </button>
              <button
                onClick={logoutUser}
                className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>

      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8 text-center">
        <h2 className="text-4xl sm:text-5xl font-semibold text-white mb-2">
          Discover Properties
        </h2>
        <p className="text-slate-400 text-lg sm:text-xl">
          Browse hand-picked properties from verified owners
        </p>
      </div>

      {/* Loading/Error */}
      {loading && (
        <p className="text-center text-slate-400 mt-20">Loading properties...</p>
      )}
      {error && (
        <p className="text-center text-red-400 mt-20">{error}</p>
      )}
      {!loading && !error && properties.length === 0 && (
        <p className="text-center text-slate-400 mt-20">
          No properties available yet.
        </p>
      )}

      {/* Property Grid */}
      {!loading && properties.length > 0 && (
        <div className="max-w-7xl mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <PropertyCard
              key={property._id}
              property={property}
              currentUser={user}
            />
          ))}
        </div>
      )}
    </div>
  );
}
