import type { Request, Response } from "express";
import userModel from "../models/user.model.js";
import { config } from "../config/config.js"
import jwt from "jsonwebtoken"

async function sendTokenResponse(user: any, res: Response, message: string) {
    const token = jwt.sign({
        id: user._id
    }, config.JWT_SECRET, {
        expiresIn: '7d'
    })

    res.cookie('token', token)

    res.status(200).json({
        message,
        success: true,
        user: {
            id: user._id,
            fullname: user.fullname,
            email: user.email
        }
    })
}

export const register = async (req: Request, res: Response) => {
    const { fullname, email, password } = req.body;

    try {
        const existingUser = await userModel.findOne({
            $or: [
                { email },
                { fullname }
            ]
        })
        if (existingUser) {
            return res.status(409).json({
                message: "User already exists"
            })
        }

        const user = await userModel.create({
            fullname,
            email,
            password
        })

        await sendTokenResponse(user, res, 'User registered successfully')

    } catch (err) {
        console.log(err)
        return res.status(500).json({
            message: "Internal server error"
        })
    }
};

export const login = async (req: Request, res: Response) => {
    const { fullname, email, password } = req.body

    try {
        const user = await userModel.findOne({
            $or: [
                { email },
                { fullname }
            ]
        })
        if (!user) {
            return res.status(401).json({
                message: "User not found"
            })
        }

        const isMatch = await user.comparePassword(password)
        if (!isMatch) {
            return res.status(401).json({
                message: "Incorrect password"
            })
        }

        await sendTokenResponse(user, res, "Login successfully")

    }
    catch (error) {
        console.log(error)
        res.status(500).json({
            message: "Internal server error"
        })
    }
}

export const logout = async (req: Request, res: Response) => {
    res.clearCookie('token')
    res.status(200).json({
        message: "Logout successfully"
    })
}