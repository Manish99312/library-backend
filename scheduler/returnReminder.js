const cron = require('node-cron');
const { sendReturnReminder } = require('../controllers/issueController');

// Schedule daily at 9 AM
cron.schedule('0 9 * * *', async () => {
  try {
    console.log('Running return reminder job...');
    await sendReturnReminder();
    console.log('Return reminder job completed');
  } catch (err) {
    console.error('Error in return reminder job:', err);
  }
});

module.exports = {};
