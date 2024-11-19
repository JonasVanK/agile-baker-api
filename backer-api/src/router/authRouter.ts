import { Router } from "express"
import { GetRefreshToken, Login } from "../controllers/authController"

const authRoute = Router()

authRoute.post('/refresh-tokens', GetRefreshToken)
authRoute.post('/login', Login)

export default authRoute