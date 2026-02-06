import API from "./api.js";

// Add a property
export const addProperty = (propertyData) =>
  API.post("/property", propertyData);

// Get all properties
export const getAllProperties = () => API.get("/property");

// Show interest in a property
export const showInterest = (propertyId) =>
  API.post(`/property/interest/${propertyId}`);
