import { permanentRedirect } from "next/navigation";
import { blueprintPath } from "@/lib/craft-report";

/** Legacy craft URL — redirect to `/blueprint/[id]`. */
export default async function LegacyCraftReportRedirect({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  permanentRedirect(blueprintPath(id));
}