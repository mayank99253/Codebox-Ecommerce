import mongoose from "mongoose";
import bcrypt from "bcrypt"

const userSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    fullname: { type: String, required: true },
    contact: {
        type: String,
        required: function () {
            return this.authProvider === "local"
        },
        unique:true,
        sparse  :true
    },
    password: {
        type: String,
        required: function () {
            return this.authProvider === "local"
        },
        select: false
    },
    setPassword : {
        type : Boolean,
        default:false
    },
    role: {
        type: String,
        enum: ["buyer", "seller"],
        default: "buyer",
        required: true
    },

    authProvider: {
        type: String,
        enum: ["local", "google"],
        default: 'local'
    },
    googleId: { type: String , unique: true ,sparse: true}, // for filtering google users
    phoneVerified : {type : Boolean , default : false},
    emailOtp: {
        type :String
    },
    emailOtpExpiry: Date,
    emailVerified : {
        type :Boolean,
        default :false
    },
} ,{timestamps: true});

userSchema.pre("save", async function () {
    if (!this.isModified("password")) return;
    try {
        this.password = await bcrypt.hash(this.password, 12);
        this.setPassword = true; 
    } catch (error) {
        throw new Error(error)
    }
});

userSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password);
}

export const userModel = mongoose.model("user", userSchema);