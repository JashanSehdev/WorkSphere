import pg from "pg";
import { env_var } from "./dotenv.config.js";

const { Pool } = pg;

export const pool = new Pool({
    connectionString: env_var.DATABASE_URL,
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000
});

export const checkDatabaseConnection = async () => {
    try {
        const result = await pool.query("SELECT NOW()");

        console.log("PostgreSQL connected successfully!");
        console.log("Database time:", result.rows[0].now);

        return true;
    } catch (error) {
        console.error("PostgreSQL connection failed:", error);
        return false;
    }
};