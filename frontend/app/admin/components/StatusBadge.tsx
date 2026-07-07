const STYLES: Record<string, string> = {
  active: "bg-success/10 text-success",
  published: "bg-success/10 text-success",
  confirmed: "bg-success/10 text-success",
  completed: "bg-success/10 text-success",
  resolved: "bg-success/10 text-success",
  inactive: "bg-slate-200 text-slate-600",
  draft: "bg-slate-200 text-slate-600",
  pending: "bg-accent/15 text-accent-dark",
  new: "bg-secondary/15 text-secondary-dark",
  cancelled: "bg-red-100 text-red-600",
  rejected: "bg-red-100 text-red-600",
  contacted: "bg-secondary/15 text-secondary-dark",
};

export default function StatusBadge({ status }: { status: string }) {
  const style = STYLES[status?.toLowerCase()] || "bg-slate-200 text-slate-600";
  return (
    <span className={`inline-block px-2.5 py-1 rounded-full font-poppins text-[11px] font-bold capitalize ${style}`}>
      {status}
    </span>
  );
}
