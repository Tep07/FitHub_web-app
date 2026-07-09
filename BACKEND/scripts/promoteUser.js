require('dotenv').config();
const { User } = require('../models');

const email = process.argv[2];
if (!email) {
  console.error('Usage: node promoteUser.js user@example.com');
  process.exit(1);
}

(async () => {
  try {
    const user = await User.findOne({ where: { email } });
    if (!user) {
      console.error('User not found:', email);
      process.exit(2);
    }
    user.role = 'admin';
    await user.save();
    console.log('Promoted user to admin:', email, 'user_id=', user.user_id);
    process.exit(0);
  } catch (e) {
    console.error('Error:', e.message);
    process.exit(3);
  }
})();
