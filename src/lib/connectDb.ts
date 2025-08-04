
import mongoose from "mongoose";

type ConnectionObject = {
    isConnected?: number;
};

const connection: ConnectionObject = {};

async function connectDb(): Promise<void> {
    if (connection.isConnected) {
        console.log('Already Connected to Db');
        return
    }

    try {
        const Db = await mongoose.connect(process.env.MongoDb_Uri || '', {})

        connection.isConnected = Db.connections[0].readyState;

        console.log("Connected to MongoDb");

    } catch (err) {

        console.log('failed to connect with db', err);

        process.exit(1);
    }
}

export default connectDb;