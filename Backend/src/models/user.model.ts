import mongoose from 'mongoose'
import bcrypt from "bcryptjs";
import { Document } from "mongoose";

export interface IUser extends Document {
    fullname: string;
    email: string;
    password: string;
    refreshToken: string;
    comparePassword(password: string): Promise<boolean>;
}

const userSchema = new mongoose.Schema<IUser>({
    fullname: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: [true, "Email already exists"]
    },
    password: {
        type: String,
        required: [true, "Password is required"]
    },
    refreshToken: {
        type: String,
        default: null
    }

})

userSchema.pre('save', async function () {
    if (!this.isModified('password')) return;

    const hash = await bcrypt.hash(this.password, 10);
    this.password = hash;
})

userSchema.methods.comparePassword = async function (password: string): Promise<boolean> {
    return await bcrypt.compare(password, this.password)
}

const userModel = mongoose.model<IUser>("User", userSchema)

export default userModel