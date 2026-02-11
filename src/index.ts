import app from "./app";
import { config } from "dotenv";
import { connectDatabase } from "./mysql/connection";
import { initialization } from "./redis/connection";

config();

const init = async () => {
    try {
        await connectDatabase()
        await initialization()
        const PORT = process.env.PORT || 5000;
        app.listen(PORT, () =>
            console.log("Application Server Listening On Port : ", PORT),
        );
    } catch (error) {
        console.log("App initialization error: ", error)
        process.exit(1) 
     }
};

init();
