import { NextResponse } from 'next/server';
import { z } from 'zod';
import { calculateLeadScore, getLeadTier } from '@/lib/scoring';

const referSchema = z.object({
  firstName: z.string().min(1).max(100),
  email: z.string().email(),
  incomeRange: z.string().optional(),
  homeStatus: z.enum(['no', 'yes-keep', 'yes-sell']).optional(),
  timeline: z.enum(['immediately', '3-6-months', '6-12-months', 'just-researching']).optional(),
  savings: z.number().optional(),
  status: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const data = referSchema.parse(body);
    const score = calculateLeadScore(data);
    const tier = getLeadTier(score);

    // In production, this would trigger emails to specific agencies

    if (tier === 'High-Value') {
      // Logic to notify premium partners immediately
    }

    return NextResponse.json({
      success: true,
      score,
      tier,
      message: tier === 'High-Value'
        ? "Priority Partner Match Found."
        : "Lead recorded for digest."
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid input", details: error.issues }, { status: 400 });
    }
    return NextResponse.json({ error: "Referral failed" }, { status: 500 });
  }
}
