
import { createPool ,Pool} from "mysql2/promise"
import { CREATE_TABLE_USERS } from "./tables"


let pool:Pool 

const connectDatabase=async()=>{
    try {

        pool=createPool({port:+process!.env!.MYSQL_PORT!,
            host:process.env.MYSQL_HOST,
            user:process.env.MYSQL_USER,
            password:process.env.MYSQL_PASSWORD,
            database:process.env.MYSQLDATABASE
        })
        await pool.getConnection()
        console.log("Connected to MYSQl 🚀🚀")
        await pool.execute(CREATE_TABLE_USERS)
        console.log("Table users created")
    } catch (error) {
           console.log("Error connecting to MYSQl: ",error)
           throw error
    }
}


export {connectDatabase, pool}