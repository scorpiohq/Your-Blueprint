import { permanentRedirect } from "next/navigation";
import { blueprintPath } from "@/lib/craft-report";

/** Legacy URL — permanent redirect to `/blueprint/[id]`. */
export default async function LegacyReportRedirect({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  permanentRedirect(blueprintPath(id));
}