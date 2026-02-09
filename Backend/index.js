require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db.connection");
const mainRoute = require("./routes/main.route");

const app = express();

// Connect DB
connectDB();

//Middleware
app.use(
  cors({
    origin: "http://localhost:5173", // React Vite default port
    credentials: true, // allow cookies or auth headers
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended : true}));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));


// Routes
app.use("/api", mainRoute);

app.get("/", (req, res) => {
  res.send("API is running");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
