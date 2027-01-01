import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import SupportEmail from "@/app/components/SupportEmail";

export async function POST(req: NextRequest) {
  const { name, email, subject, message } = await req.json();
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "Email is not configured" },
      { status: 500 }
    );
  }

  const resend = new Resend(apiKey);

  try {
    const { data, error } = await resend.emails.send({
      from: "Dyvos <info@dyvostech.com>",
      to: ["info@dyvostech.com"],
      replyTo: email,
      subject: subject,
      react: SupportEmail({ name, email, message, subject }),
    });

    if (error) {
      return NextResponse.json({ error }, { status: 500 });
    }

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error }, { status: 500 });
  }
}
