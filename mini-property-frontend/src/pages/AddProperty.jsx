import React, { useState } from "react";
import { addProperty } from "../api/property";
import { useNavigate } from "react-router-dom";

export default function AddProperty() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    price: "",
  });

  const [image, setImage] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "", api: "" });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrors({ ...errors, image: "Only image files allowed" });
      return;
    }

    setImage(file);
    setErrors({ ...errors, image: "" });
  };

  const validate = () => {
    const newErrors = {};

    if (!form.title.trim()) newErrors.title = "Title is required";
    if (!form.location.trim()) newErrors.location = "Location is required";
    if (form.price === "") {
       newErrors.price = "Price is required";
    } else if (Number(form.price) <= 0) {
       newErrors.price = "Price must be greater than 0";
    }
    if (!image) newErrors.image = "Property image is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");

    if (!validate()) return;

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("title", form.title.trim());
      formData.append("description", form.description.trim());
      formData.append("location", form.location.trim());
      formData.append("price", form.price);
      formData.append("image", image);

      const { data } = await addProperty(formData);

      setSuccess(data.message || "Property added successfully");
      setForm({ title: "", description: "", location: "", price: "" });
      setImage(null);
      navigate("/");
    } catch (err) {
      setErrors({
        api: err.response?.data?.message || "Something went wrong",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] to-[#020617] flex items-center justify-center px-4">
      <div className="w-full max-w-xl bg-[#020617] border border-slate-800 rounded-2xl shadow-2xl p-8">
        <h1 className="text-3xl font-semibold text-white mb-2">
          Add New Property
        </h1>
        <p className="text-slate-400 mb-6">
          Fill in the details below to list a new property.
        </p>

        {errors.api && (
          <div className="bg-red-500/10 text-red-400 border border-red-500/30 px-4 py-2 rounded-lg mb-4">
            {errors.api}
          </div>
        )}

        {success && (
          <div className="bg-green-500/10 text-green-400 border border-green-500/30 px-4 py-2 rounded-lg mb-4">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Title */}
          <div>
            <label className="block text-sm text-slate-300 mb-1">
              Property Title
            </label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              className={`w-full bg-slate-900 text-white px-4 py-2.5 rounded-lg border 
              ${
                errors.title
                  ? "border-red-500"
                  : "border-slate-700 focus:border-blue-500"
              }`}
            />
            {errors.title && (
              <p className="text-red-400 text-xs mt-1">{errors.title}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm text-slate-300 mb-1">
              Description
            </label>
            <textarea
              name="description"
              rows="3"
              value={form.description}
              onChange={handleChange}
              className="w-full bg-slate-900 text-white px-4 py-2.5 rounded-lg border border-slate-700"
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm text-slate-300 mb-1">
              Location
            </label>
            <input
              name="location"
              value={form.location}
              onChange={handleChange}
              className={`w-full bg-slate-900 text-white px-4 py-2.5 rounded-lg border 
              ${
                errors.location
                  ? "border-red-500"
                  : "border-slate-700 focus:border-blue-500"
              }`}
            />
            {errors.location && (
              <p className="text-red-400 text-xs mt-1">
                {errors.location}
              </p>
            )}
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm text-slate-300 mb-1">
              Price
            </label>
            <input
              name="price"
              type="number"
              value={form.price}
              onChange={handleChange}
              className={`w-full bg-slate-900 text-white px-4 py-2.5 rounded-lg border 
              ${
                errors.price
                  ? "border-red-500"
                  : "border-slate-700 focus:border-blue-500"
              }`}
            />
            {errors.price && (
              <p className="text-red-400 text-xs mt-1">{errors.price}</p>
            )}
          </div>

          {/* Image */}
          <div>
            <label className="block text-sm text-slate-300 mb-1">
              Property Image
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full text-slate-300"
            />
            {errors.image && (
              <p className="text-red-400 text-xs mt-1">{errors.image}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full mt-4 py-3 rounded-lg font-medium text-white transition 
            ${
              loading
                ? "bg-blue-600/40 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "Saving Property..." : "Add Property"}
          </button>
        </form>
      </div>
    </div>
  );
}
