/**
 * Password Hasher Utility
 * Use this script to generate bcrypt hashes for passwords
 * 
 * Usage:
 * node scripts/hashPassword.js "your_password_here"
 */

const bcrypt = require('bcrypt');

const hashPassword = async (password) => {
  try {
    if (!password) {
      console.error('❌ Error: Please provide a password');
      console.log('Usage: node scripts/hashPassword.js "your_password"');
      process.exit(1);
    }

    const saltRounds = 10;
    const hash = await bcrypt.hash(password, saltRounds);
    
    console.log('\n✅ Password hashed successfully!\n');
    console.log('Original:', password);
    console.log('Hash:', hash);
    console.log('\nYou can use this hash in your SQL INSERT/UPDATE statements.');
    console.log('Example:');
    console.log(`UPDATE Usuario SET Contrasena_Hash = '${hash}' WHERE Email = 'user@example.com';`);
    console.log('\n');
    
  } catch (error) {
    console.error('❌ Error hashing password:', error.message);
    process.exit(1);
  }
};

// Get password from command line arguments
const password = process.argv[2];

if (!password) {
  console.log('Password Hasher Utility');
  console.log('======================\n');
  console.log('Usage: node scripts/hashPassword.js "your_password"\n');
  console.log('Example:');
  console.log('  node scripts/hashPassword.js "MySecurePassword123"\n');
  process.exit(0);
}

hashPassword(password);