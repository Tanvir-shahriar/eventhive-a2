import pool  from "./db";

const createTableQuery = `
CREATE TABLE IF NOT EXISTS new_users1 (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    ROLE VARCHAR(50) CHECK (ROLE IN ('attendee', 'organizer')) NOT NULL DEFAULT 'member',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
`;

export const initDatabase = async () => {
    await pool.query(createTableQuery);
    console.log("Database table created");
}
