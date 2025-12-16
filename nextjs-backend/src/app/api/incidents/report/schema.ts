import { z } from "zod";

export const incidentReportSchema = z.object({
  reporterId: z.string().min(1),
  type: z.enum([
    "accident",
    "breakdown",
    "roadblock",
    "hazard",
    "congestion",
    "police_check"
  ]),
  description: z.string().min(1).max(2000),
  location: z.object({
    lat: z.number().min(-90).max(90),
    lng: z.number().min(-180).max(180)
  }),
  severity: z.enum(["low", "medium", "high"]).optional(),
  mediaUrls: z.array(z.string().url()).optional()
});

export type IncidentReportInput = z.infer<typeof incidentReportSchema>;


