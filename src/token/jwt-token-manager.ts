
import jwt from "jsonwebtoken"
export const generateJwtToken = (id: string, email: string, tokenType: "access" | "refresh") => {

    const token = jwt.sign({ id, email }, process.env.JWT_SECRET_KEY!, {
        expiresIn: tokenType === "access" ? "1h" : "7d",
    })
    return token
}
