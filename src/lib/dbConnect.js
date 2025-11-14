import mongoose from "mongoose";


let isConnected = false;

async function dbConnect() {

  if (isConnected) return;
  else{
    try{
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("✅✅ DB Successfully Connected ✅✅")
        isConnected = true;
    }catch(err){
        console.log("Error in DB Connection"); 
    }
  }
  
}

export default dbConnect;
