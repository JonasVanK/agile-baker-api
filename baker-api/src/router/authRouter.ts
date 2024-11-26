import { Router } from "express"
import { GetRefreshToken, Login, Logout } from "../controllers/authController"

const authRouter = Router()

authRouter.post('/refresh-token', GetRefreshToken)
authRouter.post('/login', Login)
authRouter.post('/logout', Logout)

export default authRouter