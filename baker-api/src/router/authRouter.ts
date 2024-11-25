import { Router } from "express"
import { GetRefreshToken, Login } from "../controllers/authController"

const authRouter = Router()

authRouter.post('/refresh-token', GetRefreshToken)
authRouter.post('/login', Login)

export default authRouter