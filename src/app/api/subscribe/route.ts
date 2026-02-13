import { NextResponse } from 'next/server';
import { z } from 'zod';

const subscribeSchema = z.object({
  email: z.string().email(),
  firstName: z.string().min(1).max(100),
  guide: z.string().optional(),
  status: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    subscribeSchema.parse(body);

    // In production, you would send this to Mailchimp, SendGrid, or Hubspot
    // await emailService.sendGuide(data.email, data.firstName);

    return NextResponse.json({ success: true, message: "Subscription successful. Guide sent." });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid input", details: error.issues }, { status: 400 });
    }
    return NextResponse.json({ error: "Subscription failed" }, { status: 500 });
  }
}
