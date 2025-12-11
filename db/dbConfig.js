const mysql = require("mysql2/promise");

const dbConnection = mysql.createPool({
  host: "localhost",
  user: "evangadi.admin",
  password: "123456",
  database: "evangadi-db",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test connection
(async () => {
  try {
    const connection = await dbConnection.getConnection();
    console.log("✅ MySQL Connected Successfully!");
    connection.release();
  } catch (err) {
    console.log("❌ Database connection failed:");
    console.log(err.message);
  }
})();

module.exports = dbConnection; // ✅ export directly, no .promise()
