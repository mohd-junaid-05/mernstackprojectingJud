import mongoose from 'mongoose'

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log("connection successful to DB")
  } catch (error) {
    console.error("Error from MONGODB", error)
    process.exit(1)
  }
}