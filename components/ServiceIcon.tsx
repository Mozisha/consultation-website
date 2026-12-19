import { BookUser, FileSearch, Fingerprint, Globe2, MessagesSquare, ScrollText, type LucideProps } from "lucide-react";
import type { ServiceIcon as IconKey } from "@/lib/services";

const map = {
  passport: BookUser,
  tracking: FileSearch,
  nin: Fingerprint,
  evisa: Globe2,
  document: ScrollText,
  consultation: MessagesSquare,
} satisfies Record<IconKey, unknown>;

export function ServiceIcon({ name, ...props }: { name: IconKey } & LucideProps) {
  const Icon = map[name];
  return <Icon strokeWidth={1.25} aria-hidden {...props} />;
}
