"use client";
/* Buton curat, ca pe receptio.ro: pastilă plată, ridicare fină la hover,
   săgeata alunecă, apăsare scurtă pe telefon. */
import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  label: string;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "sun" | "ghost" | "ink" | "light";
  size?: "sm" | "md" | "lg";
  icon?: ReactNode;
  lead?: ReactNode;
  block?: boolean;
  className?: string;
};

export default function Btn({ label, href, external, onClick, type = "button", variant = "sun", size = "lg", icon, lead, block, className = "" }: Props) {
  const cls = `btnx btnx-${variant} btnx-${size} ${block ? "w-full" : ""} ${className}`;
  const inner = (
    <>
      {lead && <span className="btnx-lead">{lead}</span>}
      <span className="btnx-label">{label}</span>
      {icon && <span className="btnx-ico" aria-hidden>{icon}</span>}
    </>
  );
  if (href) {
    if (external) return <a href={href} target="_blank" rel="noopener" className={cls}>{inner}</a>;
    return <Link href={href} className={cls} onClick={onClick}>{inner}</Link>;
  }
  return <button type={type} onClick={onClick} className={cls}>{inner}</button>;
}
