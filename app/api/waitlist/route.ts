import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = body?.email;

    if (!email) {
      return NextResponse.json({ error: "Email is missing" }, { status: 400 });
    }

    // 1. Save to Supabase Database
    const { error: dbError } = await supabase
      .from("waitlist")
      .insert([{ email }]);

    if (dbError) {
      if (dbError.code === "23505") {
        return NextResponse.json({ error: "This email is already on the waitlist!" }, { status: 400 });
      }
      return NextResponse.json({ error: dbError.message }, { status: 400 });
    }

    // 2. Send Premium Welcome Email via Resend
    await resend.emails.send({
      from: "NIRVAA <onboarding@resend.dev>", // Ya apna verified domain name
      to: [email],
      subject: "You're on the waitlist! Welcome to NIRVAA 🎉",
      html: `
        <div style="font-family: Arial, sans-serif; background-color: #f6f9fc; padding: 40px 0; color: #333;">
          <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
            <div style="background-color: #000000; padding: 30px; text-align: center; color: #ffffff;">
              <h1 style="margin: 0; font-size: 24px; letter-spacing: 1px;">NIRVAA</h1>
            </div>
            <div style="padding: 40px 30px;">
              <h2 style="color: #111111; margin-top: 0;">You're officially on the list!</h2>
              <p style="font-size: 16px; line-height: 1.5; color: #555555;">
                Thank you for joining the early access waitlist for <b>NIRVAA</b>. We're building a secure digital vault to keep all your medical documents organized and always accessible.
              </p>
              <p style="font-size: 16px; line-height: 1.5; color: #555555;">
                We are rolling out invites in batches. We’ll notify you the moment your spot opens up.
              </p>
              <div style="margin: 30px 0; text-align: center;">
                <span style="background-color: #f0f0f0; padding: 12px 24px; border-radius: 6px; font-weight: bold; color: #333333; font-size: 14px;">
                  Status: Priority Access Secured
                </span>
              </div>
            </div>
            <div style="background-color: #f9f9f9; padding: 20px; text-align: center; font-size: 12px; color: #999999;">
              <p style="margin: 0;">© 2026 NIRVAA. All rights reserved.</p>
            </div>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Server exception" }, { status: 500 });
  }
}