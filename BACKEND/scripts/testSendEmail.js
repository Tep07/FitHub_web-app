const sendEmail = require('../utils/sendEmail');
const { registrationTemplate, passwordResetTemplate, orderConfirmationTemplate } = require('../utils/emailTemplates');

(async () => {
  try {
    const html = registrationTemplate({ customerName: 'Dev Tester' });
    const to = process.env.TEST_EMAIL || 'dev-test@example.com';
    console.log('Sending test email to', to);
    await sendEmail({ email: to, subject: 'Test: FitHub Registration Email', html });
    console.log('Email send complete.');
    process.exit(0);
  } catch (err) {
    console.error('Email send failed:', err);
    process.exit(1);
  }
})();
