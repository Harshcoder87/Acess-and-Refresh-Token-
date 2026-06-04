// models/user.js
import mongoose from "mongoose";



const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,   // ensures no duplicate emails in DB
      trim: true,
      lowercase: true,
    },
    password:{ 
      type: String,
       required: true,
      trim: true,
    }
  },
  { timestamps: true } // adds createdAt & updatedAt automatically
);



// Create model
const User = mongoose.model("User", userSchema);

// Export model
export default User;
