import { Response, Request } from "express"

export const getEmployee = (req: Request, res: Response) => {
    res.status(200).json({
        status: "succes",
        data: ["yes"]
    })
}