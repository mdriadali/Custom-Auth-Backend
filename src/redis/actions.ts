import { redisClient } from "./connection"


const setCache = async (key: string, data: string, EX: number) => {
    try {
        await redisClient.set(key, data, { EX })
        console.log("Redis: Set-Cache", key, "Value: ", data)
    } catch (error) {
        console.log("Error while setting redis data: ", "Key: ", key, "Error:", error)
        throw error
    }
}

const getCache = async (key: string) => {
    try {
        const value = await redisClient.get(key)
        console.log("Redis: GET-Cache", key, "value", value)
        return value
    } catch (error) {
        console.log("Error while getting redis data: ", "Key: ", key, "Error:", error)
    }
}

export {getCache, setCache}