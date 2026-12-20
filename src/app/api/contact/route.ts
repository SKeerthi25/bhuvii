import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Honeypot spam protection
    if (body.website && String(body.website).trim() !== "") {
      return NextResponse.json({ ok: true, message: "Thank you." });
    }

    const email = String(body.email || "").trim();
    const name = String(body.name || "").trim();
    const formType = String(body.formType || "contact");

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (formType !== "newsletter" && !name) {
      return NextResponse.json(
        { error: "Please provide your name." },
        { status: 400 }
      );
    }

    const toEmail = process.env.CONTACT_TO_EMAIL || "Bvivekkumar44@gmail.com";
    const subjectMap: Record<string, string> = {
      newsletter: "New Newsletter Subscriber — Bhuvi Private Ltd",
      quick_quote: `Quick Quote Request from ${name}`,
      full_quote: `Full Quote Request from ${name} (${body.postcode || "No postcode"})`,
      careers: `Job Application: ${body.role || "General"} — ${name}`,
      contact: `Website Enquiry from ${name}`,
    };
    const subject = subjectMap[formType] || `New Website Submission — ${name}`;

    const summaryLines = Object.entries(body)
      .filter(([key]) => key !== "website")
      .map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(", ") : String(value ?? "")}`)
      .join("\n");

    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (smtpHost && smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: Number(process.env.SMTP_PORT || 465),
        secure: process.env.SMTP_SECURE !== "false",
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"Bhuvi Private Ltd Website" <${smtpUser}>`,
        to: toEmail,
        replyTo: email,
        subject,
        text: summaryLines,
      });
    } else {
      // Development / preview mode when SMTP env vars are not yet configured
      console.log("[Bhuvi Form Submission]", { toEmail, subject, body });
    }

    return NextResponse.json({
      ok: true,
      message: "Submission received successfully.",
    });
  } catch (err) {
    console.error("[Bhuvi API Error]", err);
    return NextResponse.json(
      { error: "Unable to process your request. Please call 07774 998 060." },
      { status: 500 }
    );
  }
}
