
import jwt from "jsonwebtoken"
import { setCache } from "../redis/actions"
import { encryptData } from "../encryption"
import { generateRedisKey, generateTTL } from "../utils/helpers"
export const generateJwtToken = (id: string, email: string, tokenType: "access" | "refresh") => {

    const token = jwt.sign({ id, email }, process.env.JWT_SECRET_KEY!, {
        expiresIn: tokenType === "access" ? "1h" : "7d",
    })
    return token
}



export const saveRefreshToken = async (token: string, encryptedToken: string) => {

    const decodedData = jwt.decode(token, { json: true })

    if (!decodedData) throw new Error("Unable to decode token")

    const key = generateRedisKey(decodedData.id)
    const TTL = generateTTL(decodedData.exp!)
    try {
        await setCache(key, encryptedToken, TTL)
        console.log("Saved Refresh Token ")
    } catch (error) {
        console.log("Error in saving refresh token: ", error)
        throw error
    }
}