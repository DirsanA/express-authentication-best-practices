
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            trim: true,
            unique: true
        },
        password: {
            type: String,
            required: true,
            minLength: 8,
        },
        role: {
            type: String,
            default: "user",
            enum: ["user", "admin"]
        }
    },
    {
        timestamps: true
    }
);
 
async function authenticateUser(req,res,next){
    try {
         // Get token from Authorization header
        const authHeader = req.headers.authorization;

         if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "No token provided"
            });
        }
        
            // Extract token
        const token = authHeader.split(" ")[1];
          // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

          // Attach decoded user information to request
        req.user = decoded;

            // Continue to next function
        next();

    } catch (error) {
        return res.status(401).json({
            message:"Invalid or expired token"
        })
    }
}

app.get("/api/auth/profile", authenticateUser, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            message: "Profile fetched successfully",
            user
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server error"
        });
    }
});

const User = mongoose.model("User", userSchema);

export default User;
