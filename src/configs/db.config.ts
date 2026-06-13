import mysql, { Pool } from "mysql2/promise";

function getDBConfig() {
  const { DB_HOST, DB_PORT, DB_USER, DB_PASS, DB_NAME } = process.env;

  if (!DB_HOST || !DB_PORT || !DB_USER || !DB_PASS || !DB_NAME) {
    console.error("Database .env is missing");
  }

  return {
    dbHost: DB_HOST,
    dbPort: Number(DB_PORT),
    dbUser: DB_USER,
    dbPass: DB_PASS,
    dbName: DB_NAME,
  };
}

export function connectToDB(): Pool {
  const config = getDBConfig();

  const pool = mysql.createPool({
    host: config.dbHost,
    port: config.dbPort,
    user: config.dbUser,
    password: config.dbPass,
    database: config.dbName,

    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });

  pool
    .getConnection()
    .then(() =>
      console.info(
        `Succesfully connect to DB at ${config.dbHost}:${config.dbPort}`,
      ),
    )
    .catch((err) => console.error(`Failed to connect DB: ${err.message}`));
  return pool;
}
