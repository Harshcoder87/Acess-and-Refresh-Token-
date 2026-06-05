// models/user.js
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


//UserSchema is instance of class and to acess any class property we use this keyword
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


// 🔹 Pre-save middleware to hash password and it works before saving data in db
userSchema.pre(   //saving the password and hasing
  "save",  function (){
     this.password  =  await bcrypt.hashSync(this.password,10);
  }
)


//generatejwt is like a function
userSchema.methods.generateJWT = function (){
  return jwt.sign({id: this._id}, process.env.JWT_SECRET,{
    expiresIn: "1h",
})
}



// Create model
const User = mongoose.model("User", userSchema);

// Export model
export default User;


// 1. Payload (required)
// The data you want to embed inside the token.
// jwt.sign(payload, secretOrPrivateKey, [options, callback])
