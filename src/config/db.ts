import pg from "pg";
import config from "./index.js";

const pool = new pg.Pool({
  connectionString: config.connection_string,
});

export default pool;
