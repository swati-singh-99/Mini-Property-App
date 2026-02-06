const Property = require("../models/property.model");

// ADD PROPERTY
exports.addProperty = async (req, res) => {
  const { title, description, location, price } = req.body;

  // Input validation
  if (!title || !location || price == null) {
    return res
      .status(400)
      .json({
        success: false,
        message: "Title, location, and price are required",
      });
  }

  try {
    const property = new Property({
      title,
      description,
      location,
      price,
      image: `/uploads/${req.file.filename}`,
      owner: req.user.id,
    });
    await property.save();

    res.status(201).json({
      success: true,
      data: property,
      message: "Property added successfully",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// GET ALL PROPERTIES (with optional filters & pagination)
exports.getAllProperties = async (req, res) => {
  try {
    const { location, minPrice, maxPrice, page = 1, limit = 10 } = req.query;

    const filter = {};
    if (location) filter.location = { $regex: location, $options: "i" };
    if (minPrice) filter.price = { ...filter.price, $gte: Number(minPrice) };
    if (maxPrice) filter.price = { ...filter.price, $lte: Number(maxPrice) };

    const skip = (page - 1) * limit;

    const properties = await Property.find(filter)
      .populate("owner", "name email")
      .populate("interestedUsers", "name email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await Property.countDocuments(filter);

    res.json({
      success: true,
      data: properties,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// SHOW INTEREST IN A PROPERTY
exports.showInterest = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found",
      });
    }

    const userId = req.user.id;

    // convert ObjectId → string before comparison
    const alreadyInterested = property.interestedUsers.some(
      (id) => id.toString() === userId,
    );

    if (alreadyInterested) {
      return res.status(400).json({
        success: false,
        message: "You have already shown interest in this property",
      });
    }

    property.interestedUsers.push(userId);
    await property.save();

    res.status(200).json({
      success: true,
      message: "Interest shown successfully",
      interestedCount: property.interestedUsers.length,
    });
  } catch (err) {
    console.error("Show Interest Error:", err);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

