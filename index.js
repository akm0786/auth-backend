const express = require("express");
const app = express();
const mongoose = require('mongoose');
const dotenv = require("dotenv");
const userRoute = require("./routes/userRoute");
const cookieParser = require("cookie-parser");
const PORT = process.env.PORT || 4001
const cors = require("cors");

dotenv.config();

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173", // Updated to match Vite frontend
    credentials: true, // Allow cookies to be sent
  })
);

mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Log all incoming requests
app.use((req, res, next) => {
  console.log(`Request: ${req.method} ${req.url}`);
  next();
});

// route for user
app.use('/api/users', userRoute);

app.get('/', (req, res) => {
    res.send("hello world");
})

app.listen(PORT, () => {
    console.log(`server is running on ${process.env.PORT}`);
})

