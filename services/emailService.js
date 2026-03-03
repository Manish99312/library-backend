const nodemailer = require('nodemailer');

// Create transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Send book issue notification
exports.sendIssueNotification = async (toEmail, bookTitle, issueDate, returnDate) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: toEmail,
      subject: `Book Issued: ${bookTitle}`,
      html: `
        <p><strong>Book:</strong> ${bookTitle}</p>
        <p><strong>Issue Date:</strong> ${new Date(issueDate).toLocaleDateString()}</p>
        <p><strong>Return Date:</strong> ${new Date(returnDate).toLocaleDateString()}</p>
      `
    };
    console.log(mailOptions);

    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
};
