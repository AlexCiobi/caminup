"use client";
import dynamic from "next/dynamic";
import type { PropName } from "./Props3D";
const Props3D = dynamic(() => import("./Props3D"), { ssr: false });
export default function Props3DMount(p: { props: [PropName, PropName, PropName]; fixed?: boolean; band?: boolean }) { return <Props3D {...p} />; }
