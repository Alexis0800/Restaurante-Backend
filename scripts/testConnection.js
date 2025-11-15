/**
 * Test Database Connection
 * Use this script to verify database connection and credentials
 * 
 * Usage:
 * node scripts/testConnection.js
 */

require('dotenv').config();
const { testConnection, executeQuery } = require('../src/config/database');

const runTest = async () => {
  console.log('🔍 Testing database connection...\n');
  console.log('Database Configuration:');
  console.log('  Host:', process.env.DB_HOST || 'localhost');
  console.log('  User:', process.env.DB_USER || 'root');
  console.log('  Database:', process.env.DB_NAME || 'bdaaaa');
  console.log('  Port:', process.env.DB_PORT || 3306);
  console.log('');

  try {
    // Test connection
    await testConnection();
    
    // Try a simple query
    console.log('🔍 Testing query execution...');
    const result = await executeQuery('SELECT COUNT(*) as count FROM Usuario');
    console.log(`✅ Query successful! Found ${result[0].count} users in database\n`);
    
    // List tables
    console.log('📋 Database tables:');
    const tables = await executeQuery('SHOW TABLES');
    tables.forEach(table => {
      console.log(`  - ${Object.values(table)[0]}`);
    });
    
    console.log('\n✅ All tests passed! Database is ready to use.\n');
    process.exit(0);
    
  } catch (error) {
    console.error('\n❌ Database test failed:', error.message);
    console.error('\nPlease check:');
    console.error('  1. MySQL server is running');
    console.error('  2. Database credentials in .env file are correct');
    console.error('  3. Database "bdaaaa" exists');
    console.error('  4. SQL script has been executed\n');
    process.exit(1);
  }
};

runTest();