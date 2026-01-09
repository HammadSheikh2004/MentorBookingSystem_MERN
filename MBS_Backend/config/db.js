import mongoose from "mongoose"

export const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Mongo Db Connect!");
    } catch (error) {
        console.log(`Error: ${error}`);
        process.exit(1);
    }
}