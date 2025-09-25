import mongoose from "mongoose";
import dotenv from "dotenv"

dotenv.config()
let url = process.env.MONGO_URL

let Max_try = 5;
let tries = 0

function connectToDb() {


    mongoose.connect(url)
        .then((res) => {
            console.log("DB connected successfully");

        })
        .catch((error) => {
            tries++
            console.log("DB not connected");
            if (tries < Max_try) {
                connectToDb()
            } else {
                throw new Error("Data not connect after so many try")
            }
        })


}

connectToDb()
