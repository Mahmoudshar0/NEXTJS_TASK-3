import mongoose from "mongoose";

  const MongoUrl = process.env.MONGO_URL;
  // console.log("MongoUrl : ", typeof MongoUrl);
  if (!MongoUrl) throw new Error("there is a problem with MONGO_URL");
  let isConnected = false;
async function connect() {
  try {
    if (isConnected) {
      console.log("DB is already Connected");
      return;
    };
    const connect = await mongoose.connect(MongoUrl);
    isConnected = connect.connections[0].readyState;
    console.log("DB is Connected");
    // console.log("connect : ", connect);
    // console.log("connections : ", connect.connections);
    // console.log("connect ready : ", connect.connections[0].readyState);
  } catch (error) {
    console.log("DB connection error : ", error);
  }
}

export default connect;