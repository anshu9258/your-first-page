import { NextRequest, NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations";
import { hashIp, isRateLimited } from "@/lib/rate-limit";
import { prisma } from "@/lib/prisma";
import { notifyLeadOnWhatsApp } from "@/lib/whatsapp-notify";
import { Resend } from "resend";

// Created on first use, not at import time, so the build and server start
// don't crash when RESEND_API_KEY isn't available.
function getResend() {
  const key = process.env.RESEND_API_KEY;
  return key ? new Resend(key) : null;
}
export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
    const ipKey = await hashIp(ip);

    if (isRateLimited(ipKey)) {
      return NextResponse.json(
        { message: "Too many requests. Please try again in a minute." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Please check the form and try again.", errors: parsed.error.flatten() },
        { status: 400 }
      );
    }

    // Honeypot field caught something — silently accept without persisting,
    // so the bot doesn't learn its submission was rejected.
    if (parsed.data.company) {
      return NextResponse.json({ message: "Received." }, { status: 200 });
    }

    const { name, email, phone, message, source } = parsed.data;

    await prisma.contactSubmission.create({
  data: { name, email, phone, message, source, ipHash: ipKey },
});

const resend = getResend();
if (!resend || !process.env.CONTACT_EMAIL) {
  console.error("Contact email skipped: RESEND_API_KEY or CONTACT_EMAIL is not set.");
} else {
  try {
    const { error: emailError } = await resend.emails.send({
      from: "Your First Page <info@yourfirstpage.in>",
      to: [process.env.CONTACT_EMAIL],
      subject: `New website enquiry from ${name}`,
      replyTo: email,
      html: `
    <h2>New Website Enquiry</h2>

    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>Source:</strong> ${source ?? "Unknown"}</p>

    <h3>Message</h3>
    <p>${message.replace(/\n/g, "<br />")}</p>
  `,
    });

    if (emailError) {
      console.error("Contact email failed:", emailError);
    }
  } catch (emailFailure) {
    console.error("Contact email failed:", emailFailure);
  }
}

// Also ping the owner on WhatsApp (does nothing unless configured; never throws).
await notifyLeadOnWhatsApp({ name, email, phone, message, source });

return NextResponse.json({ message: "Received." }, { status: 200 });
  } catch (error) {
    console.error("Contact form submission failed:", error);
    return NextResponse.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
