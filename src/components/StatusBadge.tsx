import type { Lang, RecordStatus } from "@/lib/types";
import { labelStatus } from "@/lib/status";
import { HiOutlineExclamationTriangle } from "react-icons/hi2";
import { LuGavel, LuLandmark, LuShield, LuSiren, LuSwords } from "react-icons/lu";

const styles: Record<RecordStatus, string> = {
  demolished: "bg-danger text-paper",
  "demolition-underway": "bg-warn text-paper",
  "notice-issued": "bg-gold text-ink",
  "at-risk": "bg-ink text-paper",
  "court-stay": "bg-ok text-paper",
  "legal-dispute": "bg-warn text-paper",
  heritage: "bg-transparent text-gold-ink border border-gold",
  protected: "bg-tile text-paper",
  active: "bg-ok text-paper",
};

const icons = {
  demolished: LuSwords,
  "demolition-underway": LuSiren,
  "notice-issued": HiOutlineExclamationTriangle,
  "at-risk": LuShield,
  "court-stay": LuGavel,
  "legal-dispute": LuGavel,
  heritage: LuLandmark,
  protected: LuLandmark,
  active: LuShield,
};

type StatusBadgeProps = {
  status: RecordStatus;
  lang: Lang;
  className?: string;
};

export function StatusBadge({ status, lang, className = "" }: StatusBadgeProps) {
  const Icon = icons[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${styles[status]} ${className}`}
    >
      <Icon className="h-3 w-3" aria-hidden />
      {labelStatus(status, lang)}
    </span>
  );
}
