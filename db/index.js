import mongoose from "mongoose";


const DBconnect = async () => {
    try {
        const DBinstannce = await mongoose.connect(`${process.env.DB_URI}`)
        console.log(`\n MngoDB connected !! Host: ${
            DBinstannce.connection.host
        }`)
    } catch (error) {
        console.log("MongDB Error :", error)
    }
}

export default DBconnect