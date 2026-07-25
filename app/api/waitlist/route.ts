import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json(
        { error: "Email is required." },
        { status: 400 }
      );
    }

    const { error } = await supabase
      .from("waitlist")
      .insert([{ email }]);

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { error: "This email is already on the waitlist." },
          { status: 400 }
        );
      }

      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    await resend.emails.send({
      from: "NIRVAA <onboarding@resend.dev>",
      to: email,
      subject: "Welcome to the NIRVAA Waitlist 💜",
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;padding:24px">
          <h2>Welcome to NIRVAA 💜</h2>

          <p>Hi,</p>

          <p>Thank you for joining the <strong>NIRVAA</strong> early access waitlist.</p>

          <p>We're building a secure digital health vault where you can safely store prescriptions, lab reports, medical bills and all your health records in one place.</p>

          <p>We'll notify you as soon as early access is available.</p>

          <br>

          <p>— Team NIRVAA</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });

  } catch (err) {
    console.error(err);

    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}