require('dotenv').config();
const { Resend } = require('resend');

const resend = new Resend(process.env.RESEND_API_KEY);

const sendEmail = async ({ to, subject, html }) => {
    if (!process.env.RESEND_API_KEY) {
        throw new Error('RESEND_API_KEY is missing');
    }

    const from = process.env.EMAIL_FROM;

    if (!from) {
        throw new Error('EMAIL_FROM is missing');
    }

    const { data, error } = await resend.emails.send({
        from,
        to,
        subject,
        html
    });

    if (error) {
        throw new Error(error.message || 'Resend email failed');
    }

    return data;
};

// Booking confirmation email
const sendBookingEmail = async (userEmail, userName, eventTitle) => {
    try {
        await sendEmail({
            to: userEmail,
            subject: `Booking Confirmed: ${eventTitle}`,
            html: `
                <h2>Hi ${userName}!</h2>
                <p>Your booking for <strong>${eventTitle}</strong> is successfully confirmed.</p>
                <p>Thank you for choosing Eventify.</p>
            `
        });

        console.log('Booking email sent to', userEmail);
    } catch (error) {
        console.error('Error sending booking email:', error.message);
        throw error;
    }
};

// OTP email
const sendOtpEmail = async (userEmail, otp, type) => {
    const title = type === 'account_verification'
        ? 'Verify your Eventify Account'
        : 'Eventify Booking Verification';

    const msg = type === 'account_verification'
        ? 'Please use the following OTP to verify your new Eventify account.'
        : 'Please use the following OTP to verify and confirm your event booking.';

    try {
        await sendEmail({
            to: userEmail,
            subject: title,
            html: `
                <div style="font-family: Arial, sans-serif; text-align: center; padding: 20px;">
                    <h2 style="color: #111;">${title}</h2>
                    <p style="color: #555; font-size: 16px;">${msg}</p>
                    <div style="margin: 20px auto; padding: 15px; font-size: 24px; font-weight: bold; background: #f4f4f4; width: max-content; letter-spacing: 5px;">
                        ${otp}
                    </div>
                    <p style="color: #999; font-size: 12px;">
                        This code expires in 5 minutes. If you didn't request this, please ignore this email.
                    </p>
                </div>
            `
        });

        console.log(`OTP sent to ${userEmail} for ${type}`);
    } catch (error) {
        console.error('Error sending OTP email:', error.message);
        throw error;
    }
};

module.exports = {
    sendBookingEmail,
    sendOtpEmail
};