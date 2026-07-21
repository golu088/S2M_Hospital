import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, department, date, message, type } = body;

    // Validate required fields
    if (!name || !phone) {
      return NextResponse.json(
        { error: "Name and Phone Number are required fields." },
        { status: 400 }
      );
    }

    // SMTP Transporter configuration
    const smtpUser = process.env.SMTP_USER || "info@s2mhospital.com";
    const smtpPass = process.env.SMTP_PASS;

    const isAppointment = type === "appointment" || !!date;
    const emailSubject = isAppointment
      ? `🏥 New Appointment Request from ${name}`
      : `📩 New Contact Inquiry from ${name}`;

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; background: #ffffff;">
        <div style="background: #0b4c7d; color: #ffffff; padding: 20px; text-align: center;">
          <h2 style="margin: 0; font-size: 22px;">S2M Hospital Notification</h2>
          <p style="margin: 5px 0 0; font-size: 14px; opacity: 0.9;">${isAppointment ? "New Appointment Request" : "New Website Inquiry"}</p>
        </div>
        <div style="padding: 25px; color: #1e293b;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 10px; font-weight: bold; width: 140px; color: #ad005a;">Patient / Sender Name:</td>
              <td style="padding: 10px;">${name}</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 10px; font-weight: bold; color: #ad005a;">Phone Number:</td>
              <td style="padding: 10px;"><a href="tel:${phone}" style="color: #0b4c7d; text-decoration: none; font-weight: bold;">${phone}</a></td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 10px; font-weight: bold; color: #ad005a;">Email Address:</td>
              <td style="padding: 10px;">${email || "N/A"}</td>
            </tr>
            ${department ? `
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 10px; font-weight: bold; color: #ad005a;">Department:</td>
              <td style="padding: 10px;">${department}</td>
            </tr>` : ''}
            ${date ? `
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 10px; font-weight: bold; color: #ad005a;">Preferred Date:</td>
              <td style="padding: 10px;">${date}</td>
            </tr>` : ''}
            ${message ? `
            <tr>
              <td style="padding: 10px; font-weight: bold; vertical-align: top; color: #ad005a;">Message / Notes:</td>
              <td style="padding: 10px; line-height: 1.5;">${message}</td>
            </tr>` : ''}
          </table>
        </div>
        <div style="background: #f8fafc; padding: 15px; text-align: center; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0;">
          Sent automatically from S2M Hospital Website (Ayodhya–Gonda Road)
        </div>
      </div>
    `;

    // Send email using Nodemailer if SMTP credentials exist
    if (smtpPass) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: Number(process.env.SMTP_PORT) || 465,
        secure: true,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"S2M Hospital Web" <${smtpUser}>`,
        to: process.env.RECEIVER_EMAIL || "info@s2mhospital.com",
        subject: emailSubject,
        html: htmlContent,
      });
    } else {
      console.log("SIMULATED EMAIL DISPATCH (Configure SMTP_PASS in .env.local to send real emails):", {
        name,
        phone,
        email,
        department,
        date,
        message,
      });
    }

    return NextResponse.json({
      success: true,
      message: "Thank you! Your request has been sent to S2M Hospital administration.",
    });
  } catch (error: any) {
    console.error("Error in contact email API route:", error);
    return NextResponse.json(
      { error: "Failed to send email. Please try again or call us directly." },
      { status: 500 }
    );
  }
}
