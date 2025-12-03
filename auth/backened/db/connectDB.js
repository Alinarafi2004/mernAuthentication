import mongoose from 'mongoose'

export const connectDB = async ()=>{
    try {
        console.log("mongo_uri:",process.env.MONGO_URI)

        const conn = await mongoose.connect(process.env.MONGO_URI)

        console.log(`MongoDB Connected: ${conn.connection.host}`)
        
    } catch (error) {
        console.log("Error connecting to database",error.message)
        process.exit(1) // Exit process with failure , 1 is failure and 0 is success
    }

}