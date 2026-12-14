import { AnalysisResultSchema } from "@/lib/analysis-schema";
import { verifyEvidence, verifySupport } from "@/lib/verify";

export async function POST(req: Request) {
  let request: string;
  let requirementsInput: unknown;

  try {
    const body = await req.json();
    request = typeof body.request === "string" ? body.request : "";
    requirementsInput = body.requirements;
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!request.trim()) {
    return Response.json({ error: "Request text is empty." }, { status: 400 });
  }

  const parsed = AnalysisResultSchema.safeParse({
    requirements: requirementsInput,
    missingDecisions: [],
  });

  if (!parsed.success) {
    return Response.json({ error: "Invalid requirements payload." }, { status: 400 });
  }

  const verified = verifyEvidence(request, parsed.data);
  const supported = await verifySupport(verified);

  return Response.json(supported);
}
