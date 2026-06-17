import { Router } from 'express'
import { login, register, logout } from '../controllers/auth.controller.js'

const authRouter = Router()

authRouter.post('/register', register)
authRouter.post('/login', login)
authRouter.get('/logout', logout)

export default authRouter