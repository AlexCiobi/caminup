import { AlertCircle } from "lucide-react";
export default function Err({ msg, id }: { msg?: string; id?: string }) {
  if (!msg) return null;
  return (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-[13.5px] font-medium fade-up" style={{ color: "var(--err)" }} role="alert">
      <AlertCircle size={15} className="mt-[2px] shrink-0" /> {msg}
    </p>
  );
}
