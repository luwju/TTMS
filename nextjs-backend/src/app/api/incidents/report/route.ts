import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/mongodb";
import { incidentReportSchema } from "./schema";

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get("content-type") || "";

    if (contentType.includes("multipart/form-data")) {
      // For now, accept JSON-like fields and pre-uploaded media URLs.
      const formData = await req.formData();
      const json = formData.get("payload")?.toString();

      if (!json) {
        return NextResponse.json(
          { error: "Missing payload field in form-data" },
          { status: 400 }
        );
      }

      const parsed = incidentReportSchema.parse(JSON.parse(json));
      return await persistIncident(parsed);
    }

    const body = await req.json();
    const parsed = incidentReportSchema.parse(body);
    return await persistIncident(parsed);
  } catch (err: any) {
    if (err.name === "ZodError") {
      return NextResponse.json(
        { error: "Validation failed", details: err.errors },
        { status: 400 }
      );
    }

    console.error("Error in POST /api/incidents/report", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

async function persistIncident(parsed: any) {
  const db = await getDb();
  const incidents = db.collection("incidents");

  const now = new Date();
  const reportId = `INC_${now
    .toISOString()
    .replace(/[-:]/g, "")
    .split(".")[0]}_${Math.random().toString(36).substring(2, 7).toUpperCase()}`;

  const doc = {
    reportId,
    reporterId: new ObjectId(parsed.reporterId),
    type: parsed.type,
    status: "reported",
    location: {
      type: "Point",
      coordinates: [parsed.location.lng, parsed.location.lat]
    },
    description: parsed.description,
    mediaUrls: parsed.mediaUrls ?? [],
    severity: parsed.severity ?? "low",
    timestamp: {
      reported: now,
      acknowledged: null,
      resolved: null
    },
    assignedOfficerId: null,
    verificationScore: 0
  };

  const result = await incidents.insertOne(doc);

  return NextResponse.json(
    {
      _id: result.insertedId,
      reportId,
      status: doc.status
    },
    { status: 201 }
  );
}


