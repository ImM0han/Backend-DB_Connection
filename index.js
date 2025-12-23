import dotenv from "dotenv";

dotenv.config();

import mongoose  from "mongoose";
import { DB_NAME } from "./constants.js";
import express from 'express';
const app = express()
import DBconnect from "./db/index.js";

DBconnect()
try {
    app.on("error: ", (error) => {
        console.log("error :", error)
        throw err
    })

    app.listen(process.env.PORT || 3000, () => {
        console.log(`App is Listening in ${process.env.PORT}`)
    })
} catch (error) {
    console.log("Db is not connected :", error);
    
}




// ( async () => {
//     try {
//        await mongoose.connect(`${process.env.DB_URI}/${DB_NAME}`)
//        app.on("error :", (error) =>{
//         console.log("ERRR: ", error)
//         throw err
//        })

//        app.listen(process.env.PORT, () => {
//         console.log(`App is listening on port ${process.env.PORT}`)
//        })
//     } catch (error) {
//         console.error("error :", error)
//         throw err
//     }
// })()