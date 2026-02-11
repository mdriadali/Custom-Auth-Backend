import { Request, Response } from "express"
import { pool } from "../mysql/connection"
import { GET_USER_BY_EMAIL, GET_USER_BY_ID } from "../mysql/queries"
import { INSART_USER_STATEMENT } from "../mysql/mutations"
import bcrypt from "bcrypt"
import { generateJwtToken } from "../token/jwt-token-manager"

const getUserBy = async (by: "email" | "id", value: string) => {
    try {
        const conn = await pool.getConnection()
        const result = await conn.query(
            by === "email" ? GET_USER_BY_EMAIL : GET_USER_BY_ID, [value]
        )
        //@ts-ignore
        const user = result[0][0]
        console.log("user retrived: ",user)
        return user
    } catch (error) {
        console.log("Error while retrieving user: ", error)
        throw error
    }
}

const setAuthTokens=(id:string,email:string,res:Response)=>{
const accessToken=generateJwtToken(id,email,"access")
const refreshToken=generateJwtToken(id,email,"refresh")
}


const getUser = async (req: Request, res: Response,) => {

    try {
        const { id } = req.params

        if (!id || isNaN(Number(id))) {
            return res.status(400).json({ message: "Invalid user id" })
        }
        //@ts-ignore
        const user = await getUserBy("id", id)

        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }

        return res.status(200).json({ message: "User retrived", user })


    } catch (error) {
        console.log("Error occurred ", error)
        res
            .status(500)
            .json({ message: "Unxpected error occurred, try again later" })
        throw error
    }
}


const registerUser = async (req: Request, res: Response,) => {

    try {

        const { name, email, password } = req.body

        if (!name || !email || !password) {

            return res.status(422).json({ message: "Data missing" })
        }

        const user = await getUserBy("email", email)

        if (user) {
            return res.status(404).json({ message: `User already exists with id: ${user.id} ` })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const conn = await pool.getConnection()
        const result = await conn.query(INSART_USER_STATEMENT, [name, email, hashedPassword])

        console.log("user inserted: ", result)


        return res.status(200).json({ message: "User inserted", user: result })


    } catch (error) {
        console.log("Error occurred ", error)
        res
            .status(500)
            .json({ message: "Unxpected error occurred, try again later" })
        throw error
    }
}


const loginUser = async (req: Request, res: Response,) => {

    try {

        const { email, password } = req.body

        if (!email || !password) {

            return res.status(422).json({ message: "Data missing" })
        }

         const user = await getUserBy("email", email)

        // if (user) {
        //     return res.status(404).json({ message: `User already exists with id: ${user.id} ` })
        // }

        // const conn = await pool.getConnection()
        // const result = await conn.query(GET_USER_BY_EMAIL, [email])

        // console.log("user retrieved: ", result)
        // //@ts-ignore
        // const user = result[0][0]

        if (!user) {
            return res.status(401).json({ message: "user not found" })
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password)

        if (!isPasswordCorrect) {
            return res.status(401).json({ message: "Invalid Password" })
        }


        return res.status(200).json({ message: "User retrieved", user: user})


    } catch (error) {
        console.log("Error occurred ", error)
        res
            .status(500)
            .json({ message: "Unxpected error occurred, try again later" })
        throw error
    }
}

export { getUser, registerUser, loginUser }