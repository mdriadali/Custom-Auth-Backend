import { createClient } from "redis"

let redisClient = createClient()
const initialization = async () => {
    try {
        redisClient.on("error", (err) => console.log("Error event occured in redis", err))
        await redisClient.connect()
        console.log("Redis connection successful 🚀🚀")

    } catch (error) {
        console.log(" Error initialization Redis: ", error)
        throw error
    }
}

export {redisClient, initialization}