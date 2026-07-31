import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, brand, message } = body;

    // Basic Validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    // Server Console Logging
    console.log("------------------------------------------------");
    console.log("📩 NEW UGC PORTFOLIO INQUIRY RECEIVED");
    console.log(`From: ${name} (${email})`);
    console.log(`Brand/Product: ${brand || "Not specified"}`);
    console.log(`Message: ${message}`);
    console.log("------------------------------------------------");

    // Nodemailer Email Sending Logic
    const host = process.env.EMAIL_HOST;
    const port = Number(process.env.EMAIL_PORT) || 587;
    const user = process.env.EMAIL_USER;
    const pass = process.env.EMAIL_PASS;
    const recipient = process.env.EMAIL_TO || "m.uzairhayatofficial@gmail.com";

    if (host && user && pass) {
      const transporter = nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        auth: { user, pass },
      });

      await transporter.sendMail({
        from: `"${name}" <${user}>`,
        replyTo: email,
        to: recipient,
        subject: `New UGC Ad Project Inquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nBrand/Product: ${brand || "N/A"}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; color: #1e293b;">
            <h2 style="color: #4f46e5;">New UGC Ad Project Inquiry</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <p><strong>Brand / Product:</strong> ${brand || "Not specified"}</p>
            <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
            <h3>Message:</h3>
            <p style="white-space: pre-wrap; background: #f8fafc; padding: 15px; border-radius: 8px;">${message}</p>
          </div>
        `,
      });
      console.log(`✅ Email successfully sent to ${recipient}`);
    } else {
      console.log("ℹ️ SMTP environment variables not configured. Skipping email dispatch (logged above).");
    }

    return NextResponse.json({
      success: true,
      message: "Thank you! Your message has been received.",
    });
  } catch (error: any) {
    console.error("Error handling contact form submission:", error);
    return NextResponse.json(
      { success: false, error: "Failed to send message. Please try again later." },
      { status: 500 }
    );
  }
}
