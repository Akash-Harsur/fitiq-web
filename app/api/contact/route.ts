
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Create transporter once and reuse it
const titanEmail = process.env.TITAN_EMAIL;
const titanPassword = process.env.TITAN_PASSWORD;
const contactReceiver = process.env.CONTACT_RECEIVER;

const transporter =
  titanEmail && titanPassword
    ? nodemailer.createTransport({
        host: "smtpout.secureserver.net",
        port: 465,
        secure: true,
        auth: {
          user: titanEmail,
          pass: titanPassword,
        },
        authMethod: "LOGIN",
      })
    : null;

// Escape user input before inserting into HTML
function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      firstName,
      lastName = "",
      email,
      subject = "",
      message,
    } = body ?? {};

    // Validate input types
    if (
      typeof firstName !== "string" ||
      typeof lastName !== "string" ||
      typeof email !== "string" ||
      typeof subject !== "string" ||
      typeof message !== "string"
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid input." },
        { status: 400 }
      );
    }

    // Clean input
    const cleanFirstName = firstName.trim();
    const cleanLastName = lastName.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim().replace(/[\r\n]/g, " ");
    const cleanMessage = message.trim();

    // Required fields
    if (!cleanFirstName || !cleanEmail || !cleanMessage) {
      return NextResponse.json(
        {
          success: false,
          message: "First name, email and message are required.",
        },
        { status: 400 }
      );
    }

    // Length validation
    if (
      cleanFirstName.length > 80 ||
      cleanLastName.length > 80 ||
      cleanEmail.length > 254 ||
      cleanSubject.length > 150 ||
      cleanMessage.length > 5000
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "One or more fields exceed the allowed length.",
        },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(cleanEmail)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    // Check email configuration
    if (!transporter || !contactReceiver) {
      console.error("Contact email configuration is missing.");

      return NextResponse.json(
        {
          success: false,
          message: "Email service is temporarily unavailable.",
        },
        { status: 500 }
      );
    }

    // Escape all user-controlled HTML
    const safeFirstName = escapeHtml(cleanFirstName);
    const safeLastName = escapeHtml(cleanLastName);
    const safeEmail = escapeHtml(cleanEmail);
    const safeSubject = escapeHtml(cleanSubject);
    const safeMessage = escapeHtml(cleanMessage).replace(/\n/g, "<br />");

    // Send email
    await transporter.sendMail({
      from: titanEmail,
      to: contactReceiver,
      replyTo: cleanEmail,

      subject: cleanSubject
        ? `FitVIQ Contact: ${cleanSubject}`
        : `New Contact Message from ${cleanFirstName}`,

      text: `
New message received from FitVIQ website.

Name: ${cleanFirstName} ${cleanLastName}
Email: ${cleanEmail}
Subject: ${cleanSubject || "Not specified"}

Message:
${cleanMessage}
      `,

      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
          <h2>New FitVIQ Contact Message</h2>

          <p><strong>Name:</strong> ${safeFirstName} ${safeLastName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Subject:</strong> ${safeSubject || "Not specified"}</p>

          <hr />

          <p><strong>Message:</strong></p>
          <p>${safeMessage}</p>
        </div>
      `,
    });

    console.log("CONTACT_EMAIL_SENT_SUCCESSFULLY");

    return NextResponse.json(
      {
        success: true,
        message: "Message sent successfully.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("CONTACT_FORM_ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to send message. Please try again later.",
      },
      { status: 500 }
    );
  }
}