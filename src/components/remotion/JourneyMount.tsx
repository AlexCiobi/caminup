"use client";
import dynamic from "next/dynamic";
const JourneyPlayer = dynamic(() => import("./JourneyPlayer"), { ssr: false, loading: () => <div className="aspect-[1080/1350] rounded-[1.25rem] bg-paper border border-[var(--line)]" /> });
export default function JourneyMount() { return <JourneyPlayer />; }
