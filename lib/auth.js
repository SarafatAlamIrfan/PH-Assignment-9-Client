import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

// connect to MongoDB (same database as the Express server)
const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db(process.env.DB_NAME || "drivefleet");

// make sure MongoDB is connected before using auth
// (if an old connection was closed, this opens a new one)
export async function connectDB() {
  await client.connect();
}

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),

  // login with email and password
  emailAndPassword: {
    enabled: true,
    // assignment needs at least 6 characters
    minPasswordLength: 6,
    // after register, the user goes to the login page
    autoSignIn: false,
  },

  // login with google
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
  },
});
