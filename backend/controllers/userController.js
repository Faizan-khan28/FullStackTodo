const User = require("../model/userModel.js")
const z = require("zod")
const bcrypt = require("bcrypt")
const generateTokenAndSaveInCookies = require("../jwt/token.js")

const userSchema = z.object({
    email:z.string().email({message : "email invaled"}),
    username:z.string().min(3,{message: "username atleast 3 characters long"}),
    password:z.string().min(6,{message: "password atleast 6 charactres long"})
})

const signup = async (req , res) => {
  try {
    const {username , email , password} = req.body;
    if(!username || !email || !password) {
        return res.status(400).json({message: "All fields are required"})
    }

    const validation = userSchema.safeParse({username,email,password})
    if (!validation.success) {
      const errorMessage = validation.error.errors.map((err) => err.message);
      return res.status(400).json({ errors: errorMessage });
    }

    const user = await User.findOne({email})
    if(user) {
        return res.status(400).json({message: "user already exist"})
    }
    
    const hashPassword = await bcrypt.hash(password , 10)

    const newUser = new User({username , email , password: hashPassword})
    await newUser.save();
    
    if(newUser) {
        const token = await generateTokenAndSaveInCookies(newUser._id, res)
        return res.status(201).json({message: "user registrate successfully", newUser, token}) 
    }
  } catch (error) {
    console.log(error)
    return res.status(500).json({ message: "Internal Server Error" })
  }
}

const login = async (req , res) => {
    const {email , password} = req.body;

   try {
    if(!email || !password) {
        return res.status(400).json({message: "all fields are required"})
    } 

    const user = await User.findOne({email}).select("+password")
    if(!user || !(await bcrypt.compare(password,user.password))) {
        return res.status(400).json({message : "email or password Invalid"})
    }

    const token = await generateTokenAndSaveInCookies(user._id, res);
    res.status(200).json({message: "user login succussfully", user , token});

   } catch (error) {
      console.log(error)
      return res.status(500).json({message : "error occuring in login"})
   }
}

const logout = (req ,res ) => {
   try {
    res.clearCookie("jwt",{
        path : "/"
    });
    res.status(200).json({message : "user logOut succssfully"})
   } catch (error) {
     console.log(error)
    return res.status(500).json({message : "error occuring in logOut"})
   }
}

module.exports = {
    signup,
    login,
    logout,
}