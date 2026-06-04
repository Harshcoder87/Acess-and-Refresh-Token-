
import express from "express";
import dotenv from "dotenv";
import connectDB from "./src/config/db.js";


const app = express(); // Express instance

dotenv.config(); // loads variables from .env
connectDB(); // connect to MongoDB

// Middleware (optional, add as needed)
app.use(express.json());


// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

// Export app for use in app.js or other files
export default app;


