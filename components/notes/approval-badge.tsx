import { CheckCircle2, Clock3, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { NoteStatus } from "@/types/database";

export function ApprovalBadge({ status }: { status: NoteStatus }) {
  if (status === "approved") return <Badge tone="green"><CheckCircle2 className="size-3" /> Approved</Badge>;
  if (status === "rejected") return <Badge tone="red"><XCircle className="size-3" /> Rejected</Badge>;
  return <Badge tone="amber"><Clock3 className="size-3" /> Pending review</Badge>;
}
