import { Router } from "express"
import { GetRefreshToken } from "../controllers/authController"

const authRoute = Router()

authRoute.post('/refresh-tokens', GetRefreshToken)

export default authRoute