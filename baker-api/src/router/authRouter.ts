import { Router } from "express"
import { GetRefreshToken, Login, Logout } from "../controllers/authController"

const authRoute = Router()

authRoute.post('/refresh-tokens', GetRefreshToken)
authRoute.post('/login', Login)
authRoute.post('/logout', Logout)


export default authRoute