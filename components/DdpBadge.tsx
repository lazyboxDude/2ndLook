import type { Incoterm } from "@/lib/products";

const labels: Record<Incoterm, string> = {
  DDP: "Inkl. Zoll & MwSt.",
  DDU: "Zzgl. Zoll & MwSt.",
};

export default function DdpBadge({ incoterm }: { incoterm: Incoterm }) {
  return (
    <span
      className={`rounded-sm px-3 py-1 text-xs font-medium ${
        incoterm === "DDP" ? "bg-surface-hero text-muted" : "bg-accent-pale text-[#6b4a00]"
      }`}
    >
      {labels[incoterm]} ({incoterm})
    </span>
  );
}

export function DdpNote({ incoterm }: { incoterm: Incoterm }) {
  return (
    <span className={`text-xs ${incoterm === "DDP" ? "text-muted" : "font-medium text-accent"}`}>
      {labels[incoterm]} ({incoterm})
    </span>
  );
}
