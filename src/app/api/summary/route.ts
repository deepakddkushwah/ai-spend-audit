import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const savings =
      body.totalMonthlySavings;

    const tools =
      body.recommendations
        .map((item: any) => item.tool)
        .join(", ");

    // TEMP AI SUMMARY
    const summary = `
Your company is currently overspending on
${tools}.

Based on your usage patterns, you could
save approximately $${savings} every month
by switching to more cost-efficient plans.

Most of your unnecessary spending comes
from paying for higher-tier collaboration
plans that your current team size likely
does not require.
`;

    return NextResponse.json({
      summary,
    });
  } catch (error) {
    return NextResponse.json(
      {
        summary:
          "Your AI stack has optimization opportunities that could reduce costs significantly.",
      },
      { status: 200 }
    );
  }
}