import pkg from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const { Pool } = pkg;

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});


export const connectDB = async () => {
  try {
    const client = await pool.connect();
    console.log("✅ Connected to Vercel PostgreSQL");
    client.release();
  } catch (err) {
    console.error("❌ Connection error:", err.message);
  }
};