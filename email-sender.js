const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "VOTRE_EMAIL@gmail.com",
    pass: "VOTRE_MOT_DE_PASSE",
  },
});

const mailOptions = {
  from: "VOTRE_EMAIL@gmail.com",
  to: "DESTINATAIRE@gmail.com",
  subject: "Hello from Node.js",
  text: "This is a test email sent from Node.js!",
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log(error);
  } else {
    console.log("Email envoyé: " + info.response);
  }
});
