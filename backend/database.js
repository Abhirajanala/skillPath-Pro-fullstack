const mysql = require('mysql2');
require('dotenv').config();

// Create MySQL connection
const connection = mysql.createConnection({
  host: process.env.DB_HOST ,
  user: process.env.DB_USER ,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT 
});

// Connect to MySQL
connection.connect((err) => {
  if (err) {
    console.error('❌ Database connection failed: ' + err.message);
    console.log('💡 Please make sure:');
    console.log('   1. MySQL server is running');
    console.log('   2. Database "skillpath_pro" exists');
    console.log('   3. MySQL credentials are correct');
    return;
  }
  console.log('✅ Connected to MySQL database: skillpath_pro');
  
  // Test the connection with a simple query
  connection.query('SELECT COUNT(*) as subject_count FROM subjects', (err, results) => {
    if (err) {
      console.log('⚠️  Database connected but tables might not be created yet');
      console.log('💡 Run the SQL script to create tables and insert data');
    } else {
      console.log(`📊 Database has ${results[0].subject_count} subjects`);
    }
  });
});

module.exports = connection;